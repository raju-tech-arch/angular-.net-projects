namespace LoginFormApi.DTOs
{
    public class TwoFactorRequest
    {
        public string SessionId { get; set; } = string.Empty; // generated during login
        public string Code { get; set; } = string.Empty;
    }
}
