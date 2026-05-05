using Inventory.Application.DTOs;
using Inventory.Application.UseCases.StockMovements;
using Microsoft.AspNetCore.Mvc;

namespace Inventory.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StockMovementsController(
    GetStockMovementsUseCase getAll,
    GetStockMovementsByProductUseCase getByProduct,
    CreateStockMovementUseCase create) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll() =>
        Ok(await getAll.ExecuteAsync());

    [HttpGet("product/{productId:int}")]
    public async Task<IActionResult> GetByProduct(int productId) =>
        Ok(await getByProduct.ExecuteAsync(productId));

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateStockMovementDto dto)
    {
        var (movement, error) = await create.ExecuteAsync(dto);
        if (error is not null) return BadRequest(new { error });
        return Ok(movement);
    }
}
