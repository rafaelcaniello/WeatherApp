namespace WeatherApi.Models;

// mapper de cidades favoritas
public class FavoriteCity
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string UserId { get; set; } = string.Empty;
}