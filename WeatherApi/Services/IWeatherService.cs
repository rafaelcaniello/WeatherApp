using WeatherApi.DTOs;

namespace WeatherApi.Services;

public interface IWeatherService
{
    // retorna as condições climáticas atuais de uma cidade
    Task<WeatherDto> GetCurrentWeatherAsync(string city);
    // retorna o forecast para os próximos 5 dias de uma cidade
    Task<ForecastDto> GetFiveDayForecastAsync(string city);
}
