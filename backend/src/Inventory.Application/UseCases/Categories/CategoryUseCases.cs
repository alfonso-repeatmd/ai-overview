using Inventory.Application.DTOs;
using Inventory.Application.Interfaces;

namespace Inventory.Application.UseCases.Categories;

public class GetCategoriesUseCase(ICategoryRepository repository)
{
    public async Task<IEnumerable<CategoryDto>> ExecuteAsync()
    {
        var categories = await repository.GetAllAsync();
        return categories.Select(c => new CategoryDto(c.Id, c.Name, c.Description, c.CreatedAt, c.UpdatedAt));
    }
}

public class GetCategoryByIdUseCase(ICategoryRepository repository)
{
    public async Task<CategoryDto?> ExecuteAsync(int id)
    {
        var category = await repository.GetByIdAsync(id);
        return category is null
            ? null
            : new CategoryDto(category.Id, category.Name, category.Description, category.CreatedAt, category.UpdatedAt);
    }
}

public class CreateCategoryUseCase(ICategoryRepository repository)
{
    public async Task<CategoryDto> ExecuteAsync(CreateCategoryDto dto)
    {
        var category = new Domain.Entities.Category(dto.Name, dto.Description);
        var created = await repository.AddAsync(category);
        return new CategoryDto(created.Id, created.Name, created.Description, created.CreatedAt, created.UpdatedAt);
    }
}

public class UpdateCategoryUseCase(ICategoryRepository repository)
{
    public async Task<CategoryDto?> ExecuteAsync(int id, UpdateCategoryDto dto)
    {
        var category = await repository.GetByIdAsync(id);
        if (category is null) return null;

        category.Update(dto.Name, dto.Description);
        await repository.UpdateAsync(category);
        return new CategoryDto(category.Id, category.Name, category.Description, category.CreatedAt, category.UpdatedAt);
    }
}

public class DeleteCategoryUseCase(ICategoryRepository repository)
{
    public async Task<bool> ExecuteAsync(int id)
    {
        if (!await repository.ExistsAsync(id)) return false;
        await repository.DeleteAsync(id);
        return true;
    }
}
