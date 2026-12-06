using LevelUp.Domain.Common;

namespace LevelUp.Domain.Entities;

/// <summary>
/// A Level Up graduate.
/// </summary>
public class Graduate : IEntity
{
    public Guid GraduateId { get; set; }

    // TODO: Add the remaining properties listed in the Practical Assessment document.

    // Exposes GraduateId to the generic repositories without adding a second "Id" property
    // to the model (explicit interface members are ignored by EF Core and the JSON serializer).
    Guid IEntity.Id => GraduateId;
}
