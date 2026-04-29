using Microsoft.EntityFrameworkCore;
using WeatherApi.Data;
using WeatherApi.Models;

namespace WeatherApi.Repositories;

// repositório para acesso no banco de dados das Cidades Favoritas
public class FavoriteCityRepository : IFavoriteCityRepository
{
    private readonly AppDbContext _context;

    public FavoriteCityRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<FavoriteCity>> GetAllByUserAsync(string userId) =>
        await _context.FavoriteCities
            .Where(c => c.UserId == userId)
            .ToListAsync();

    public async Task<FavoriteCity> AddAsync(FavoriteCity city)
    {
        _context.FavoriteCities.Add(city);
        await _context.SaveChangesAsync();
        return city;
    }

    public async Task<bool> RemoveAsync(int id, string userId)
    {
        var city = await _context.FavoriteCities
            .FirstOrDefaultAsync(c => c.Id == id && c.UserId == userId);

        if (city is null) return false;

        _context.FavoriteCities.Remove(city);
        await _context.SaveChangesAsync();
        return true;
    }
}
