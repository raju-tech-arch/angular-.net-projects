using System.Collections.Concurrent;  
using LoginFormApi.Data;              
using LoginFormApi.DTOs;              
using LoginFormApi.Models;            
using LoginFormApi.Services;          
using Microsoft.AspNetCore.Identity;  
using Microsoft.AspNetCore.Mvc;       
using Microsoft.EntityFrameworkCore;  

namespace LoginFormApi.Controllers
{
    [ApiController]                        // Marks this class as an API controller (auto model validation, etc.)
    [Route("api/[controller]")]            // Route becomes "api/auth"
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _db;              // Database context for CRUD operations
        private readonly IPasswordHasher<User> _hasher; // Used for hashing and verifying passwords
        private readonly IEmailSender _email;           // Email sending service (for 2FA codes)

        // In-memory store for temporary 2FA codes: Email -> (Code, ExpiryTime)
        private static readonly ConcurrentDictionary<string, (string Code, DateTime Expires)> _twoFa
            = new();

        // Constructor: dependencies injected by ASP.NET Core DI
        public AuthController(AppDbContext db, IPasswordHasher<User> hasher, IEmailSender email)
        {
            _db = db;
            _hasher = hasher;
            _email = email;
        }

        // -------------------------- REGISTER --------------------------
        [HttpPost("register")] // POST api/auth/register
        public async Task<IActionResult> Register(RegisterRequest request)
        {
            // Validate password: cannot be empty, must match confirm password
            if (string.IsNullOrWhiteSpace(request.Password) ||
                request.Password != request.ConfirmPassword)
                return BadRequest(new { Message = "Passwords do not match." });

            // ---------- ADMIN PATH ----------
            // If email provided → register as Admin (Admins must use 2FA)
            if (!string.IsNullOrWhiteSpace(request.Email))
            {
                // Ensure no duplicate email in database
                if (await _db.users.AnyAsync(u => u.Email == request.Email))
                    return BadRequest(new { Message = "Email already registered." });

                // Create Admin user
                var admin = new User
                {
                    Email = request.Email,
                    Role = "Admin",
                    Requires2FA = true
                };

                // Hash password before storing
                admin.PasswordHash = _hasher.HashPassword(admin, request.Password);

                // Save Admin to database
                _db.users.Add(admin);
                await _db.SaveChangesAsync();

                return Ok(new { Message = "Admin registered successfully." });
            }

            // ---------- CUSTOMER PATH ----------
            // Customer must have a Username
            if (string.IsNullOrWhiteSpace(request.Username))
                return BadRequest(new { Message = "Username required for customer registration." });

            // Ensure username is not already taken
            if (await _db.users.AnyAsync(u => u.Username == request.Username))
                return BadRequest(new { Message = "Username already taken." });

            // Create Customer user
            var customer = new User
            {
                Username = request.Username,
                Role = "Customer",
                Requires2FA = false
            };

            // Hash password before storing
            customer.PasswordHash = _hasher.HashPassword(customer, request.Password);

            // Save Customer to database
            _db.users.Add(customer);
            await _db.SaveChangesAsync();

            return Ok(new { Message = "Customer registered successfully." });
        }

        // -------------------------- LOGIN --------------------------
        [HttpPost("login")] // POST api/auth/login
        public async Task<IActionResult> Login(LoginRequest request)
        {
            User? user;

            // If identifier looks like email → find Admin by email
            if (request.Identifier.Contains("@"))
                user = await _db.users.FirstOrDefaultAsync(u => u.Email == request.Identifier);
            else // Otherwise → find Customer by username
                user = await _db.users.FirstOrDefaultAsync(u => u.Username == request.Identifier);

            // If user not found → Unauthorized
            if (user == null)
                return Unauthorized(new { Message = "Invalid credentials." });

            // Verify password hash
            var result = _hasher.VerifyHashedPassword(user, user.PasswordHash, request.Password);
            if (result == PasswordVerificationResult.Failed)
                return Unauthorized(new { Message = "Invalid credentials." });

            // ---------- ADMIN LOGIN WITH 2FA ----------
            if (user.Requires2FA && !string.IsNullOrWhiteSpace(user.Email))
            {
                // Generate random 6-digit code
                var code = Random.Shared.Next(100000, 999999).ToString();

                // Generate a unique session ID
                var sessionId = Guid.NewGuid().ToString();

                // Store 2FA code against sessionId with expiry
                _twoFa[sessionId] = (code, DateTime.UtcNow.AddMinutes(5));

                // Create email content
                var html = $@"
                    <p>Your login verification code is:</p>
                    <h2 style=""letter-spacing:3px"">{code}</h2>
                    <p>This code expires in 5 minutes.</p>";

                // Send email with 2FA code
                await _email.SendAsync(user.Email, "Your 2FA Login Code", html);

                // Return sessionId to frontend
                return Ok(new
                {
                    Requires2FA = true,
                    SessionId = sessionId,
                    Message = "2FA code sent to email."
                });
            }


            // ---------- CUSTOMER LOGIN ----------
            return Ok(new { Requires2FA = false, Message = "Login successful." });
        }

        // -------------------------- VERIFY 2FA --------------------------
        [HttpPost("verify-2fa")]
        public async Task<IActionResult> Verify2FA([FromBody]TwoFactorRequest request)
        {
            if (!_twoFa.TryGetValue(request.SessionId, out var entry))
                return BadRequest(new { Message = "No active 2FA session. Please login again." });

            if (DateTime.UtcNow > entry.Expires)
            {
                _twoFa.TryRemove(request.SessionId, out _);
                return Unauthorized(new { Message = "2FA code expired. Please login again." });
            }

            if (!string.Equals(request.Code, entry.Code, StringComparison.Ordinal))
                return Unauthorized(new { Message = "Invalid 2FA code." });

            _twoFa.TryRemove(request.SessionId, out _);

            // ✅ Issue JWT token here
            return Ok(new { Message = "Admin login successful." });
        }
    }
}
