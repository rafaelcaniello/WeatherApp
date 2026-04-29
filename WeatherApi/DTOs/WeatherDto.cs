namespace WeatherApi.DTOs;

public record WeatherDto(
    string City,
    double Temperature,
    double FeelsLike,
    string Description,
    int Humidity,
    double WindSpeed
);

public record ForecastDto(
    string City,
    List<ForecastDayDto> Days
);

public record ForecastDayDto(
    DateTime Date,
    double MinTemp,
    double MaxTemp,
    string Description
);
