using Microsoft.AspNetCore.Mvc;
using WeatherApi.DTOs;
using WeatherApi.Services;

namespace WeatherApi.Controllers;

[ApiController]
[Route("api/auth")]

// controller responsável pelos endpoints de autenticação
public class AuthController : ControllerBase
{
    private readonly IAuthService _authService;

    public AuthController(IAuthService authService)
    {
        _authService = authService;
    }

    // registra um novo usuário e retorna um token JWT
    [HttpPost("register")]
    public async Task<IActionResult> Register([FromBody] RegisterRequest request)
    {
        var result = await _authService.RegisterAsync(request);
        return Ok(result);
    }

    // autentica um usuário existente e retorna um token JWT
    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var result = await _authService.LoginAsync(request);
        return Ok(result);
    }
}
