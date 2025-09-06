namespace LoginFormApi.DTOs
{
    public class LoginRequest
    {
        public string Identifier { get; set; } = string.Empty; 
        // Can be Username or Email
        public string Password { get; set; } = string.Empty;
    }
}


