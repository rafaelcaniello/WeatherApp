namespace WeatherApi.DTOs;

public record FavoriteCityRequest(string Name);
public record FavoriteCityResponse(int Id, string Name);
