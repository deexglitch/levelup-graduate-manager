using LevelUp.Domain.Entities;

namespace LevelUp.Application.Graduates;

/// <summary>A graduate as returned by the API. Property names and formats match the example JSON.</summary>
public record GraduateResponse(
    Guid GraduateId,
    string FirstName,
    string LastName,
    string EmailAddress,
    string PhoneNumber,
    DateOnly DateOfBirth,
    int Age,
    DateTime DateCreated,
    DateTime? DateEdited,
    bool IsDeleted)
{
    public static GraduateResponse From(Graduate g) => new(
        g.GraduateId,
        g.FirstName,
        g.LastName,
        g.EmailAddress,
        g.PhoneNumber,
        g.DateOfBirth,
        g.Age,
        g.DateCreated,
        g.DateEdited,
        g.IsDeleted);
}
