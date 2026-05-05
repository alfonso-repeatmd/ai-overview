using Inventory.Application.DTOs;
using Inventory.Application.Interfaces;

namespace Inventory.Application.UseCases.Products;

public class GetProductsUseCase(IProductRepository repository)
{
    public async Task<IEnumerable<ProductDto>> ExecuteAsync()
    {
        var products = await repository.GetAllAsync();
        return products.Select(ProductMapper.MapToDto);
    }
}

public class GetProductByIdUseCase(IProductRepository repository)
{
    public async Task<ProductDto?> ExecuteAsync(int id)
    {
        var product = await repository.GetByIdAsync(id);
        return product is null ? null : ProductMapper.MapToDto(product);
    }
}

public class CreateProductUseCase(IProductRepository productRepository, ICategoryRepository categoryRepository)
{
    public async Task<(ProductDto? Product, string? Error)> ExecuteAsync(CreateProductDto dto)
    {
        if (!await categoryRepository.ExistsAsync(dto.CategoryId))
            return (null, $"Category with id {dto.CategoryId} not found.");

        if (await productRepository.SKUExistsAsync(dto.SKU))
            return (null, $"A product with SKU '{dto.SKU}' already exists.");

        var product = new Domain.Entities.Product(dto.Name, dto.Description, dto.SKU, dto.Price, dto.Stock, dto.MinStock, dto.CategoryId);
        var created = await productRepository.AddAsync(product);
        var full = await productRepository.GetByIdAsync(created.Id);
        return (ProductMapper.MapToDto(full!), null);
    }
}

public class UpdateProductUseCase(IProductRepository productRepository, ICategoryRepository categoryRepository)
{
    public async Task<(ProductDto? Product, string? Error)> ExecuteAsync(int id, UpdateProductDto dto)
    {
        var product = await productRepository.GetByIdAsync(id);
        if (product is null) return (null, null);

        if (!await categoryRepository.ExistsAsync(dto.CategoryId))
            return (null, $"Category with id {dto.CategoryId} not found.");

        if (await productRepository.SKUExistsAsync(dto.SKU, id))
            return (null, $"A product with SKU '{dto.SKU}' already exists.");

        product.Update(dto.Name, dto.Description, dto.SKU, dto.Price, dto.MinStock, dto.CategoryId);
        await productRepository.UpdateAsync(product);
        var full = await productRepository.GetByIdAsync(id);
        return (ProductMapper.MapToDto(full!), null);
    }
}

public class DeleteProductUseCase(IProductRepository repository)
{
    public async Task<bool> ExecuteAsync(int id)
    {
        if (!await repository.ExistsAsync(id)) return false;
        await repository.DeleteAsync(id);
        return true;
    }
}

internal static class ProductMapper
{
    internal static ProductDto MapToDto(Domain.Entities.Product p) =>
        new(p.Id, p.Name, p.Description, p.SKU, p.Price, p.Stock, p.MinStock,
            p.CategoryId, p.Category?.Name ?? string.Empty, p.IsLowStock(),
            p.CreatedAt, p.UpdatedAt);
}
