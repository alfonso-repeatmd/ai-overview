namespace Inventory.Domain.Entities;

public class Product
{
    public int Id { get; private set; }
    public string Name { get; private set; } = string.Empty;
    public string Description { get; private set; } = string.Empty;
    public string SKU { get; private set; } = string.Empty;
    public decimal Price { get; private set; }
    public int Stock { get; private set; }
    public int MinStock { get; private set; }
    public int CategoryId { get; private set; }
    public Category? Category { get; private set; }
    public DateTime CreatedAt { get; private set; }
    public DateTime UpdatedAt { get; private set; }

    private readonly List<StockMovement> _stockMovements = new();
    public IReadOnlyCollection<StockMovement> StockMovements => _stockMovements.AsReadOnly();

    private Product() { }

    public Product(string name, string description, string sku, decimal price, int stock, int minStock, int categoryId)
    {
        SetName(name);
        Description = description;
        SetSKU(sku);
        SetPrice(price);
        SetStock(stock);
        MinStock = minStock >= 0 ? minStock : 0;
        CategoryId = categoryId;
        CreatedAt = DateTime.UtcNow;
        UpdatedAt = DateTime.UtcNow;
    }

    public void Update(string name, string description, string sku, decimal price, int minStock, int categoryId)
    {
        SetName(name);
        Description = description;
        SetSKU(sku);
        SetPrice(price);
        MinStock = minStock >= 0 ? minStock : 0;
        CategoryId = categoryId;
        UpdatedAt = DateTime.UtcNow;
    }

    public void AddStock(int quantity)
    {
        if (quantity <= 0)
            throw new ArgumentException("Quantity must be greater than zero.", nameof(quantity));
        Stock += quantity;
        UpdatedAt = DateTime.UtcNow;
    }

    public void RemoveStock(int quantity)
    {
        if (quantity <= 0)
            throw new ArgumentException("Quantity must be greater than zero.", nameof(quantity));
        if (quantity > Stock)
            throw new InvalidOperationException($"Cannot remove {quantity} units. Current stock is {Stock}.");
        Stock -= quantity;
        UpdatedAt = DateTime.UtcNow;
    }

    public bool IsLowStock() => Stock <= MinStock;

    private void SetName(string name)
    {
        if (string.IsNullOrWhiteSpace(name))
            throw new ArgumentException("Product name cannot be empty.", nameof(name));
        Name = name.Trim();
    }

    private void SetSKU(string sku)
    {
        if (string.IsNullOrWhiteSpace(sku))
            throw new ArgumentException("SKU cannot be empty.", nameof(sku));
        SKU = sku.Trim().ToUpperInvariant();
    }

    private static void SetPrice(decimal price)
    {
        if (price < 0)
            throw new ArgumentException("Price cannot be negative.", nameof(price));
    }

    private void SetStock(int stock)
    {
        if (stock < 0)
            throw new ArgumentException("Stock cannot be negative.", nameof(stock));
        Stock = stock;
    }
}
