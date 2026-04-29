using System.Text.Json;
using WeatherApi.DTOs;

namespace WeatherApi.Services;

// serviço responsável pela integração com a API OpenWeatherMap
public class WeatherService : IWeatherService
{
    private readonly HttpClient _httpClient;
    private readonly string _apiKey;
    private readonly string _baseUrl;

    public WeatherService(HttpClient httpClient, IConfiguration config)
    {
        _httpClient = httpClient;
        _apiKey = config["OpenWeatherMap:ApiKey"]!;
        _baseUrl = config["OpenWeatherMap:BaseUrl"]!;
    }

    public async Task<WeatherDto> GetCurrentWeatherAsync(string city)
    {
        var url = $"{_baseUrl}/weather?q={city}&appid={_apiKey}&units=metric&lang=pt_br";
        var response = await _httpClient.GetAsync(url);

        if (!response.IsSuccessStatusCode)
            throw new Exception($"Cidade '{city}' não encontrada.");

        var json = await response.Content.ReadAsStringAsync();
        var doc = JsonDocument.Parse(json);
        var root = doc.RootElement;

        return new WeatherDto(
            City: root.GetProperty("name").GetString()!,
            Temperature: root.GetProperty("main").GetProperty("temp").GetDouble(),
            FeelsLike: root.GetProperty("main").GetProperty("feels_like").GetDouble(),
            Description: root.GetProperty("weather")[0].GetProperty("description").GetString()!,
            Humidity: root.GetProperty("main").GetProperty("humidity").GetInt32(),
            WindSpeed: root.GetProperty("wind").GetProperty("speed").GetDouble()
        );
    }

    public async Task<ForecastDto> GetFiveDayForecastAsync(string city)
    {
        var url = $"{_baseUrl}/forecast?q={city}&appid={_apiKey}&units=metric&lang=pt_br";
        var response = await _httpClient.GetAsync(url);

        if (!response.IsSuccessStatusCode)
            throw new Exception($"Cidade '{city}' não encontrada.");

        var json = await response.Content.ReadAsStringAsync();
        var doc = JsonDocument.Parse(json);
        var list = doc.RootElement.GetProperty("list");

        // Agrupa por dia (a API retorna de 3 em 3 horas)
        var days = list.EnumerateArray()
            .GroupBy(item =>
                DateTimeOffset.FromUnixTimeSeconds(item.GetProperty("dt").GetInt64()).Date)
            .Take(5)
            .Select(group => new ForecastDayDto(
                Date: group.Key,
                MinTemp: group.Min(i => i.GetProperty("main").GetProperty("temp_min").GetDouble()),
                MaxTemp: group.Max(i => i.GetProperty("main").GetProperty("temp_max").GetDouble()),
                Description: group.First().GetProperty("weather")[0].GetProperty("description").GetString()!
            ))
            .ToList();

        return new ForecastDto(City: city, Days: days);
    }
}
