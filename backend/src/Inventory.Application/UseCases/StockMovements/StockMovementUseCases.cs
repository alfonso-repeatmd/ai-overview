using Inventory.Application.DTOs;
using Inventory.Application.Interfaces;
using Inventory.Domain.Enums;

namespace Inventory.Application.UseCases.StockMovements;

public class GetStockMovementsUseCase(IStockMovementRepository repository)
{
    public async Task<IEnumerable<StockMovementDto>> ExecuteAsync()
    {
        var movements = await repository.GetAllAsync();
        return movements.Select(StockMovementMapper.MapToDto);
    }
}

public class GetStockMovementsByProductUseCase(IStockMovementRepository repository)
{
    public async Task<IEnumerable<StockMovementDto>> ExecuteAsync(int productId)
    {
        var movements = await repository.GetByProductIdAsync(productId);
        return movements.Select(StockMovementMapper.MapToDto);
    }
}

public class CreateStockMovementUseCase(
    IStockMovementRepository movementRepository,
    IProductRepository productRepository)
{
    public async Task<(StockMovementDto? Movement, string? Error)> ExecuteAsync(CreateStockMovementDto dto)
    {
        var product = await productRepository.GetByIdAsync(dto.ProductId);
        if (product is null) return (null, $"Product with id {dto.ProductId} not found.");

        if (dto.Type == MovementType.Exit && dto.Quantity > product.Stock)
            return (null, $"Insufficient stock. Available: {product.Stock}, Requested: {dto.Quantity}.");

        var movement = new Domain.Entities.StockMovement(dto.ProductId, dto.Type, dto.Quantity, dto.Reason);
        var created = await movementRepository.AddAsync(movement);

        if (dto.Type == MovementType.Entry)
            product.AddStock(dto.Quantity);
        else
            product.RemoveStock(dto.Quantity);

        await productRepository.UpdateAsync(product);

        return (MapToDto(created, product.Name, product.SKU), null);
    }

    private static StockMovementDto MapToDto(Domain.Entities.StockMovement m, string productName, string productSku) =>
        new(m.Id, m.ProductId, productName, productSku, m.Type, m.Type.ToString(), m.Quantity, m.Reason, m.CreatedAt);
}

public class GetDashboardUseCase(
    IProductRepository productRepository,
    ICategoryRepository categoryRepository,
    IStockMovementRepository movementRepository)
{
    public async Task<DashboardDto> ExecuteAsync()
    {
        var products = (await productRepository.GetAllAsync()).ToList();
        var categories = await categoryRepository.GetAllAsync();
        var todayMovements = (await movementRepository.GetTodayAsync()).ToList();
        var recentMovements = (await movementRepository.GetAllAsync()).Take(10).ToList();
        var lowStockProducts = products.Where(p => p.IsLowStock()).ToList();

        return new DashboardDto(
            products.Count,
            categories.Count(),
            lowStockProducts.Count,
            todayMovements.Count,
            lowStockProducts.Select(p => new ProductDto(
                p.Id, p.Name, p.Description, p.SKU, p.Price, p.Stock, p.MinStock,
                p.CategoryId, p.Category?.Name ?? string.Empty, p.IsLowStock(),
                p.CreatedAt, p.UpdatedAt)),
            recentMovements.Select(m => new StockMovementDto(
                m.Id, m.ProductId, m.Product?.Name ?? string.Empty, m.Product?.SKU ?? string.Empty,
                m.Type, m.Type.ToString(), m.Quantity, m.Reason, m.CreatedAt)));
    }
}

internal static class StockMovementMapper
{
    internal static StockMovementDto MapToDto(Domain.Entities.StockMovement m) =>
        new(m.Id, m.ProductId, m.Product?.Name ?? string.Empty, m.Product?.SKU ?? string.Empty,
            m.Type, m.Type.ToString(), m.Quantity, m.Reason, m.CreatedAt);
}
