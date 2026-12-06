using LevelUp.Application.Common.Results;

namespace LevelUp.Application.Graduates;

/// <summary>
/// Use cases for managing graduates. Controllers call this service; this service calls the repository.
/// </summary>
public interface IGraduateService
{
    Task<ServiceResult<GraduateResponse>> CreateAsync(GraduateRequest request, CancellationToken cancellationToken = default);

    Task<IReadOnlyList<GraduateResponse>> GetAllAsync(CancellationToken cancellationToken = default);

    /// <summary>Returns null when the graduate does not exist or has been deleted.</summary>
    Task<GraduateResponse?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);

    Task<ServiceResult<GraduateResponse>> UpdateAsync(Guid id, GraduateRequest request, CancellationToken cancellationToken = default);

    /// <summary>Soft deletes. Returns false when the graduate does not exist or is already deleted.</summary>
    Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}
