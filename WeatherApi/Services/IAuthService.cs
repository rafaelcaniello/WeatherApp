using WeatherApi.DTOs;

namespace WeatherApi.Services;

public interface IAuthService
{
    // registra um novo usuário e retorna um token JWT
    Task<LoginResponse> RegisterAsync(RegisterRequest request);
    // autentica um usuário existente e retorna um token JWT
    Task<LoginResponse> LoginAsync(LoginRequest request);
}
