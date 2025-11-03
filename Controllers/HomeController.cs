using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Web_Mvc.Models;

using Microsoft.Extensions.Configuration;

namespace Web_Mvc.Controllers;

public class HomeController : Controller
{
    private readonly ILogger<HomeController> _logger;
    private readonly IConfiguration configuration;  

    public HomeController(ILogger<HomeController> logger, IConfiguration configuration)
    {
        _logger = logger;
        this.configuration = configuration; 
    }

    public IActionResult Index()
    {
        
        return View();
    }

    public IActionResult Planning()
    {
        ViewData.Add("apiUrl", this.configuration.GetValue<string>("Host"));
        return View("_FrmPlanning");
    }


    [ResponseCache(Duration = 0, Location = ResponseCacheLocation.None, NoStore = true)]
    public IActionResult Error()
    {
        return View(new ErrorViewModel { RequestId = Activity.Current?.Id ?? HttpContext.TraceIdentifier });
    }
}
