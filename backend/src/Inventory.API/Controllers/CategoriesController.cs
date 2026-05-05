using Inventory.Application.DTOs;
using Inventory.Application.UseCases.Categories;
using Microsoft.AspNetCore.Mvc;

namespace Inventory.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CategoriesController(
    GetCategoriesUseCase getAll,
    GetCategoryByIdUseCase getById,
    CreateCategoryUseCase create,
    UpdateCategoryUseCase update,
    DeleteCategoryUseCase delete) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> GetAll() =>
        Ok(await getAll.ExecuteAsync());

    [HttpGet("{id:int}")]
    public async Task<IActionResult> GetById(int id)
    {
        var category = await getById.ExecuteAsync(id);
        return category is null ? NotFound() : Ok(category);
    }

    [HttpPost]
    public async Task<IActionResult> Create([FromBody] CreateCategoryDto dto)
    {
        var created = await create.ExecuteAsync(dto);
        return CreatedAtAction(nameof(GetById), new { id = created.Id }, created);
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, [FromBody] UpdateCategoryDto dto)
    {
        var updated = await update.ExecuteAsync(id, dto);
        return updated is null ? NotFound() : Ok(updated);
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        var deleted = await delete.ExecuteAsync(id);
        return deleted ? NoContent() : NotFound();
    }
}
