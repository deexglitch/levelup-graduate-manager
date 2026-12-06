using LevelUp.Domain.Common;

namespace LevelUp.Domain.Entities;

/// <summary>
/// A Level Up graduate.
/// </summary>
public class Graduate : IEntity
{
    public Guid GraduateId { get; set; }

    public string FirstName { get; set; } = string.Empty;

    public string LastName { get; set; } = string.Empty;

    public string EmailAddress { get; set; } = string.Empty;

    public string PhoneNumber { get; set; } = string.Empty;

    public DateOnly DateOfBirth { get; set; }

    /// <summary>Calculated from <see cref="DateOfBirth"/>, as at <see cref="DateCreated"/>.</summary>
    public int Age { get; set; }

    public DateTime DateCreated { get; set; }

    /// <summary>Null until the graduate has been edited for the first time.</summary>
    public DateTime? DateEdited { get; set; }

    /// <summary>Soft delete flag. Deleted graduates stay in storage but are hidden by the API.</summary>
    public bool IsDeleted { get; set; }

    // Exposes GraduateId to the generic repositories without adding a second "Id" property
    // to the model (explicit interface members are ignored by EF Core and the JSON serializer).
    Guid IEntity.Id => GraduateId;
}
