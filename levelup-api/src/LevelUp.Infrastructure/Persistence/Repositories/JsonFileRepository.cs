using System.Linq.Expressions;
using System.Text.Json;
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
    private static readonly JsonSerializerOptions JsonOptions = new(JsonSerializerDefaults.Web)
    {
        WriteIndented = true,
    };

    // The repository is registered as scoped (one per request), so the lock has to be static.
    // A static field in a generic class exists once per T, so each file gets its own lock.
    private static readonly SemaphoreSlim FileLock = new(1, 1);

    private readonly string _filePath;

    public JsonFileRepository(IOptions<DatabaseOptions> options)
    {
        var directory = Path.GetFullPath(options.Value.JsonDataDirectory);
        _filePath = Path.Combine(directory, $"{typeof(T).Name}s.json");
    }

    public async Task<IReadOnlyList<T>> GetAllAsync(
        Expression<Func<T, bool>>? predicate = null,
        CancellationToken cancellationToken = default)
    {
        await FileLock.WaitAsync(cancellationToken);
        try
        {
            var items = await ReadAsync(cancellationToken);

            return predicate is null
                ? items
                : items.Where(predicate.Compile()).ToList();
        }
        finally
        {
            FileLock.Release();
        }
    }

    public async Task<T?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        await FileLock.WaitAsync(cancellationToken);
        try
        {
            var items = await ReadAsync(cancellationToken);
            return items.FirstOrDefault(item => item.Id == id);
        }
        finally
        {
            FileLock.Release();
        }
    }

    public async Task AddAsync(T entity, CancellationToken cancellationToken = default)
    {
        // Read, change and write happen under one lock so two requests cannot overwrite each other.
        await FileLock.WaitAsync(cancellationToken);
        try
        {
            var items = await ReadAsync(cancellationToken);
            items.Add(entity);
            await WriteAsync(items, cancellationToken);
        }
        finally
        {
            FileLock.Release();
        }
    }

    public async Task UpdateAsync(T entity, CancellationToken cancellationToken = default)
    {
        await FileLock.WaitAsync(cancellationToken);
        try
        {
            var items = await ReadAsync(cancellationToken);

            var index = items.FindIndex(item => item.Id == entity.Id);
            if (index < 0)
            {
                throw new KeyNotFoundException($"{typeof(T).Name} {entity.Id} was not found.");
            }

            items[index] = entity;
            await WriteAsync(items, cancellationToken);
        }
        finally
        {
            FileLock.Release();
        }
    }

    private async Task<List<T>> ReadAsync(CancellationToken cancellationToken)
    {
        if (!File.Exists(_filePath))
        {
            return [];
        }

        await using var stream = File.OpenRead(_filePath);

        // An empty file is treated like a missing one.
        if (stream.Length == 0)
        {
            return [];
        }

        return await JsonSerializer.DeserializeAsync<List<T>>(stream, JsonOptions, cancellationToken) ?? [];
    }

    private async Task WriteAsync(List<T> items, CancellationToken cancellationToken)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(_filePath)!);

        // Write to a temporary file first, then swap it in, so a crash mid-write
        // cannot leave a half-written Graduates.json behind.
        var tempPath = _filePath + ".tmp";

        await using (var stream = File.Create(tempPath))
        {
            await JsonSerializer.SerializeAsync(stream, items, JsonOptions, cancellationToken);
        }

        File.Move(tempPath, _filePath, overwrite: true);
    }
}
