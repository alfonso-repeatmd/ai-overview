using Inventory.Application.UseCases.StockMovements;
using Microsoft.AspNetCore.Mvc;

namespace Inventory.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController(GetDashboardUseCase getDashboard) : ControllerBase
{
    [HttpGet]
    public async Task<IActionResult> Get() =>
        Ok(await getDashboard.ExecuteAsync());
}
