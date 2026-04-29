using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WeatherApi.Services;

namespace WeatherApi.Controllers;

[ApiController]
[Route("api/weather")]

// controller responsável pelos endpoints de previsão do tempo
public class WeatherController : ControllerBase
{
    private readonly IWeatherService _weatherService;

    public WeatherController(IWeatherService weatherService)
    {
        _weatherService = weatherService;
    }

    // retorna o clima atual de uma cidade
    [HttpGet("{city}")]
    public async Task<IActionResult> GetCurrent(string city)
    {
        var result = await _weatherService.GetCurrentWeatherAsync(city);
        return Ok(result);
    }

    // retorna a previsão do tempo para os próximos 5 dias de uma cidade
    [HttpGet("{city}/forecast")]
    public async Task<IActionResult> GetForecast(string city)
    {
        var result = await _weatherService.GetFiveDayForecastAsync(city);
        return Ok(result);
    }
}
