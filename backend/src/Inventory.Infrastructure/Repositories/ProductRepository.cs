using Inventory.Application.Interfaces;
using Inventory.Domain.Entities;
using Inventory.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace Inventory.Infrastructure.Repositories;

public class ProductRepository(InventoryDbContext context) : IProductRepository
{
    public async Task<IEnumerable<Product>> GetAllAsync() =>
        await context.Products
            .Include(p => p.Category)
            .OrderBy(p => p.Name)
            .ToListAsync();

    public async Task<Product?> GetByIdAsync(int id) =>
        await context.Products
            .Include(p => p.Category)
            .FirstOrDefaultAsync(p => p.Id == id);

    public async Task<IEnumerable<Product>> GetLowStockAsync() =>
        await context.Products
            .Include(p => p.Category)
            .Where(p => p.Stock <= p.MinStock)
            .OrderBy(p => p.Stock)
            .ToListAsync();

    public async Task<Product> AddAsync(Product product)
    {
        context.Products.Add(product);
        await context.SaveChangesAsync();
        return product;
    }

    public async Task UpdateAsync(Product product)
    {
        context.Products.Update(product);
        await context.SaveChangesAsync();
    }

    public async Task DeleteAsync(int id)
    {
        var product = await context.Products.FindAsync(id);
        if (product is not null)
        {
            context.Products.Remove(product);
            await context.SaveChangesAsync();
        }
    }

    public async Task<bool> ExistsAsync(int id) =>
        await context.Products.AnyAsync(p => p.Id == id);

    public async Task<bool> SKUExistsAsync(string sku, int? excludeId = null)
    {
        var normalizedSku = sku.Trim().ToUpperInvariant();
        var query = context.Products.Where(p => p.SKU == normalizedSku);
        if (excludeId.HasValue)
            query = query.Where(p => p.Id != excludeId.Value);
        return await query.AnyAsync();
    }
}
