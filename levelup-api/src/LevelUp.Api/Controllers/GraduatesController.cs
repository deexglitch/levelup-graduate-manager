using LevelUp.Application.Graduates;
using Microsoft.AspNetCore.Mvc;

namespace LevelUp.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
public class GraduatesController(IGraduateService graduateService) : ControllerBase
{
    private readonly IGraduateService _graduateService = graduateService;

    // TODO add the graduate functionalities
}
