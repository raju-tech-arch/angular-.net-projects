namespace LoginFormApi.DTOs
{
    public class RegisterRequest
    {
        public string? Username { get; set; } // For Customers
        public string? Email { get; set; }    // For Admins
        public string Password { get; set; } = string.Empty;
        public string ConfirmPassword { get; set; } = string.Empty;
    }
}
