namespace LoginFormApi.Models
{
    public class User
    {
        public int Id { get; set; }

        // For Customers
        public string? Username { get; set; }

        // For Admins
        public string? Email { get; set; }

        public string PasswordHash { get; set; } = string.Empty;

        // Role: "Customer" or "Admin"
        public string Role { get; set; } = "Customer";

        public bool Requires2FA { get; set; } = false;
    }
}
