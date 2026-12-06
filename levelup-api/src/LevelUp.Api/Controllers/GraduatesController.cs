using LevelUp.Application.Common.Results;
using LevelUp.Application.Graduates;
using Microsoft.AspNetCore.Mvc;

namespace LevelUp.Api.Controllers;

[Route("api/[controller]")]
[ApiController]
public class GraduatesController(IGraduateService graduateService) : ControllerBase
{
    private readonly IGraduateService _graduateService = graduateService;

    /// <summary>Creates a graduate.</summary>
    [HttpPost]
    [ProducesResponseType<GraduateResponse>(StatusCodes.Status201Created)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    public async Task<IActionResult> Create(GraduateRequest request, CancellationToken cancellationToken)
    {
        var result = await _graduateService.CreateAsync(request, cancellationToken);

        if (result.Status == ResultStatus.Invalid)
        {
            return ValidationProblem(new ValidationProblemDetails(result.Errors.ToDictionary()));
        }

        var graduate = result.Value!;
        return CreatedAtAction(nameof(GetById), new { id = graduate.GraduateId }, graduate);
    }

    /// <summary>Returns a list of graduates.</summary>
    [HttpGet]
    [ProducesResponseType<IReadOnlyList<GraduateResponse>>(StatusCodes.Status200OK)]
    public async Task<IActionResult> GetAll(CancellationToken cancellationToken)
    {
        return Ok(await _graduateService.GetAllAsync(cancellationToken));
    }

    /// <summary>Returns a single graduate by ID.</summary>
    [HttpGet("{id:guid}")]
    [ProducesResponseType<GraduateResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> GetById(Guid id, CancellationToken cancellationToken)
    {
        var graduate = await _graduateService.GetByIdAsync(id, cancellationToken);

        return graduate is null ? NotFound() : Ok(graduate);
    }

    /// <summary>Updates a graduate by ID.</summary>
    [HttpPut("{id:guid}")]
    [ProducesResponseType<GraduateResponse>(StatusCodes.Status200OK)]
    [ProducesResponseType<ValidationProblemDetails>(StatusCodes.Status400BadRequest)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Update(Guid id, GraduateRequest request, CancellationToken cancellationToken)
    {
        var result = await _graduateService.UpdateAsync(id, request, cancellationToken);

        return result.Status switch
        {
            ResultStatus.NotFound => NotFound(),
            ResultStatus.Invalid => ValidationProblem(new ValidationProblemDetails(result.Errors.ToDictionary())),
            _ => Ok(result.Value),
        };
    }

    /// <summary>Deletes a graduate by ID (a soft delete).</summary>
    [HttpDelete("{id:guid}")]
    [ProducesResponseType(StatusCodes.Status204NoContent)]
    [ProducesResponseType(StatusCodes.Status404NotFound)]
    public async Task<IActionResult> Delete(Guid id, CancellationToken cancellationToken)
    {
        var deleted = await _graduateService.DeleteAsync(id, cancellationToken);

        return deleted ? NoContent() : NotFound();
    }
}
