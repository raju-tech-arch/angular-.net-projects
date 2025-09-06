    namespace LoginFormApi.DTOs
{
    // Sent back to client after login
    public class LoginResponse
    {
        public bool Success { get; set; } 
        public string Role { get; set; } = string.Empty;// "Admin" or "Customer"
        public bool Requires2FA { get; set; }   // true if Admin
        public string Message { get; set; }= string.Empty;
    }
}
