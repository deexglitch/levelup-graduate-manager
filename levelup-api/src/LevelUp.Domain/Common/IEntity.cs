namespace LevelUp.Domain.Common;

/// <summary>
/// Marker for anything that can be stored through <c>IRepository&lt;T&gt;</c>.
/// The generic repositories use <see cref="Id"/> to find, update and remove records,
/// whichever storage provider is configured.
/// </summary>
public interface IEntity
{
    Guid Id { get; }
}
