using Inventory.Domain.Entities;

namespace Inventory.Application.Interfaces;

public interface IStockMovementRepository
{
    Task<IEnumerable<StockMovement>> GetAllAsync();
    Task<IEnumerable<StockMovement>> GetByProductIdAsync(int productId);
    Task<IEnumerable<StockMovement>> GetTodayAsync();
    Task<StockMovement> AddAsync(StockMovement movement);
}
