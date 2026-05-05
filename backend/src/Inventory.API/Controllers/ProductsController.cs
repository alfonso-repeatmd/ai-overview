using Inventory.Application.DTOs;
using Inventory.Application.UseCases.Products;
using Microsoft.AspNetCore.Mvc;

namespace Inventory.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ProductsController(
    GetProductsUseCase getAll,
    GetProductByIdUseCase getById,
    CreateProductUseCase create,
    UpdateProductUseCase update,
    DeleteProductUseCase delete) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll() =>
        Ok(await getAll.ExecuteAsync());

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var product = await getById.ExecuteAsync(id);
        return product is null ? NotFound() : Ok(product);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateProductDto dto)
    {
        var (product, error) = await create.ExecuteAsync(dto);
        if (error is not null) return BadRequest(new { error });
        return CreatedAtAction(nameof(GetById), new { id = product!.Id }, product);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateProductDto dto)
    {
        var (product, error) = await update.ExecuteAsync(id, dto);
        if (error is not null) return BadRequest(new { error });
        return product is null ? NotFound() : Ok(product);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await delete.ExecuteAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}
