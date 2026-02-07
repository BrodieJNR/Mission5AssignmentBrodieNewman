using System.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Mission5AssignmentBrodieNewman.Models;


namespace MyHobbyMvc.Controllers
{
    public class HomeController : Controller
    {
        public IActionResult Index()
        {
            return View();
        }

        public IActionResult Tutor()
        {
            return View();
        }
    }
}

