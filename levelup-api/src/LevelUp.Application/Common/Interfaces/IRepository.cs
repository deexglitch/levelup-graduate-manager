using System.Linq.Expressions;
using LevelUp.Domain.Common;

namespace LevelUp.Application.Common.Interfaces;

/// <summary>
/// Generic data access abstraction. The Application layer depends only on this interface;
/// the Infrastructure layer decides where the data actually lives
/// (EF Core In-Memory, SQL Server or a JSON file, see <c>Database:Provider</c> in appsettings).
/// </summary>
public interface IRepository<T> where T : class, IEntity
{
    /// <summary>Returns every record, or only those matching <paramref name="predicate"/>.</summary>
    Task<IReadOnlyList<T>> GetAllAsync(
        Expression<Func<T, bool>>? predicate = null,
        CancellationToken cancellationToken = default);

    /// <summary>Returns the record with this id, or null when there is none.</summary>
    Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);

    Task AddAsync(T entity, CancellationToken cancellationToken = default);

    /// <summary>Saves the changes made to an existing record.</summary>
    Task UpdateAsync(T entity, CancellationToken cancellationToken = default);
}
