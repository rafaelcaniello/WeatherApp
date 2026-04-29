using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using WeatherApi.DTOs;
using WeatherApi.Models;
using WeatherApi.Repositories;

namespace WeatherApi.Controllers;

[ApiController]
[Route("api/favorites")]
[Authorize]

// controller responsável pelo gerenciamento de cidades favoritas
public class FavoritesController : ControllerBase
{
    private readonly IFavoriteCityRepository _repo;

    public FavoritesController(IFavoriteCityRepository repo)
    {
        _repo = repo;
    }

    private string UserId => User.FindFirstValue(ClaimTypes.NameIdentifier)!;

    // retorna todas as cidades favoritas do usuário autenticado
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var cities = await _repo.GetAllByUserAsync(UserId);
        var result = cities.Select(c => new FavoriteCityResponse(c.Id, c.Name));
        return Ok(result);
    }

    // adiciona uma cidade aos favoritos do usuário autenticado
    [HttpPost]
    public async Task<IActionResult> Add([FromBody] FavoriteCityRequest request)
    {
        var city = await _repo.AddAsync(new FavoriteCity
        {
            Name = request.Name,
            UserId = UserId
        });
        return CreatedAtAction(nameof(GetAll), new FavoriteCityResponse(city.Id, city.Name));
    }

    // remove uma cidade dos favoritos do usuário autenticado
    [HttpDelete("{id}")]
    public async Task<IActionResult> Remove(int id)
    {
        var removed = await _repo.RemoveAsync(id, UserId);
        return removed ? NoContent() : NotFound();
    }
}
