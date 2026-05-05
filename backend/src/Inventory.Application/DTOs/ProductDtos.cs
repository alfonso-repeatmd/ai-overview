namespace Inventory.Application.DTOs;

public record ProductDto(
    int Id,
    string Name,
    string Description,
    string SKU,
    decimal Price,
    int Stock,
    int MinStock,
    int CategoryId,
    string CategoryName,
    bool IsLowStock,
    DateTime CreatedAt,
    DateTime UpdatedAt);

public record CreateProductDto(
    string Name,
    string Description,
    string SKU,
    decimal Price,
    int Stock,
    int MinStock,
    int CategoryId);

public record UpdateProductDto(
    string Name,
    string Description,
    string SKU,
    decimal Price,
    int MinStock,
    int CategoryId);
