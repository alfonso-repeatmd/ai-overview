using Inventory.Domain.Enums;

namespace Inventory.Application.DTOs;

public record StockMovementDto(
    int Id,
    int ProductId,
    string ProductName,
    string ProductSKU,
    MovementType Type,
    string TypeName,
    int Quantity,
    string Reason,
    DateTime CreatedAt);

public record CreateStockMovementDto(
    int ProductId,
    MovementType Type,
    int Quantity,
    string Reason);

public record DashboardDto(
    int TotalProducts,
    int TotalCategories,
    int LowStockProducts,
    int TotalMovementsToday,
    IEnumerable<ProductDto> LowStockItems,
    IEnumerable<StockMovementDto> RecentMovements);
