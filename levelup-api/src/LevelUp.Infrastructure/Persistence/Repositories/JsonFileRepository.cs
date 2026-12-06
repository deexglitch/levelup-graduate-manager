using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Common;
using LevelUp.Infrastructure.Options;
using Microsoft.Extensions.Options;

namespace LevelUp.Infrastructure.Persistence.Repositories;

/// <summary>
/// <see cref="IRepository{T}"/> that stores every <typeparamref name="T"/> in a JSON file at
/// <c>{JsonDataDirectory}/{TypeName}s.json</c> (for example <c>App_Data/Graduates.json</c>).
/// </summary>
public class JsonFileRepository<T> : IRepository<T> where T : class, IEntity
{
    private readonly string _filePath;

    public JsonFileRepository(IOptions<DatabaseOptions> options)
    {
        var directory = Path.GetFullPath(options.Value.JsonDataDirectory);
        _filePath = Path.Combine(directory, $"{typeof(T).Name}s.json");
    }

    // TODO: Implement IRepository<T> by reading from and writing to _filePath.
    // Tip: several requests can hit the file at the same time.
}
