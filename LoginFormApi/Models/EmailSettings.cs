namespace LoginFormApi.Models
{
    public class EmailSettings
    {
        public string FromName { get; set; } = "LoginForm API";
        public string FromEmail { get; set; } = string.Empty;
        public string SmtpHost { get; set; } = "smtp.gmail.com";
        public int SmtpPort { get; set; } = 587;
        public bool UseStartTls { get; set; } = true;
        public string AppPassword { get; set; } = string.Empty; // use user-secrets
    }
}
