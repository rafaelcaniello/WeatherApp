using WeatherApi.Models;

namespace WeatherApi.Repositories;

public interface IFavoriteCityRepository
{
    // retorna todas as cidades favoritas de um usuário específico
    Task<List<FavoriteCity>> GetAllByUserAsync(string userId);
    // adiciona uma nova cidade favorita ao banco de dados
    Task<FavoriteCity> AddAsync(FavoriteCity city);
    // remove uma cidade favorita do banco de dados
    Task<bool> RemoveAsync(int id, string userId);
}
