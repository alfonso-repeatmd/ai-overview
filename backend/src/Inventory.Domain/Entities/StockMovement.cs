using Inventory.Domain.Enums;

namespace Inventory.Domain.Entities;

public class StockMovement
{
    public int Id { get; private set; }
    public int ProductId { get; private set; }
    public Product? Product { get; private set; }
    public MovementType Type { get; private set; }
    public int Quantity { get; private set; }
    public string Reason { get; private set; } = string.Empty;
    public DateTime CreatedAt { get; private set; }

    private StockMovement() { }

    public StockMovement(int productId, MovementType type, int quantity, string reason)
    {
        if (quantity <= 0)
            throw new ArgumentException("Quantity must be greater than zero.", nameof(quantity));

        ProductId = productId;
        Type = type;
        Quantity = quantity;
        Reason = reason?.Trim() ?? string.Empty;
        CreatedAt = DateTime.UtcNow;
    }
}
