namespace LevelUp.Application.Graduates;

/// <summary>
/// The body of POST and PUT. It deliberately has no Age, DateCreated, DateEdited, GraduateId or
/// IsDeleted, so anything the client sends for those is ignored.
/// </summary>
public class GraduateRequest
{
    public string FirstName { get; init; } = string.Empty;

    public string LastName { get; init; } = string.Empty;

    public string EmailAddress { get; init; } = string.Empty;

    public string PhoneNumber { get; init; } = string.Empty;

    /// <summary>Nullable so that a missing value can be reported instead of becoming 0001-01-01.</summary>
    public DateOnly? DateOfBirth { get; init; }
}
