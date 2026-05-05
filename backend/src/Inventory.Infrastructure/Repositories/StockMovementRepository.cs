using Inventory.Application.Interfaces;
using Inventory.Domain.Entities;
using Inventory.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Inventory.Infrastructure.Repositories;

public class StockMovementRepository(InventoryDbContext context) : IStockMovementRepository
{
    public async Task<IEnumerable<StockMovement>> GetAllAsync() =>
        await context.StockMovements
            .Include(m => m.Product)
            .OrderByDescending(m => m.CreatedAt)
            .ToListAsync();

    public async Task<IEnumerable<StockMovement>> GetByProductIdAsync(int productId) =>
        await context.StockMovements
            .Include(m => m.Product)
            .Where(m => m.ProductId == productId)
            .OrderByDescending(m => m.CreatedAt)
            .ToListAsync();

    public async Task<IEnumerable<StockMovement>> GetTodayAsync()
    {
        var today = DateTime.UtcNow.Date;
        return await context.StockMovements
            .Where(m => m.CreatedAt.Date == today)
            .ToListAsync();
    }

    public async Task<StockMovement> AddAsync(StockMovement movement)
    {
        context.StockMovements.Add(movement);
        await context.SaveChangesAsync();
        return movement;
    }
}
