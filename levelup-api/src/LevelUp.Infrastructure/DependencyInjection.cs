using LevelUp.Application.Common.Interfaces;
using LevelUp.Infrastructure.Options;
using LevelUp.Infrastructure.Persistence;
using LevelUp.Infrastructure.Persistence.Repositories;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace LevelUp.Infrastructure;

public static class DependencyInjection
{
    /// <summary>
    /// Registers the storage chosen by <c>Database:Provider</c> (InMemory, SqlServer or JsonFile)
    /// behind <see cref="IRepository{T}"/>.
    /// </summary>
    public static IServiceCollection AddInfrastructure(this IServiceCollection services, IConfiguration configuration)
    {
        var section = configuration.GetSection(DatabaseOptions.SectionName);
        services.Configure<DatabaseOptions>(section);
        var options = section.Get<DatabaseOptions>() ?? new DatabaseOptions();

        switch (options.Provider)
        {
            case DatabaseProvider.InMemory:
                services.AddDbContext<LevelUpDbContext>(db => db.UseInMemoryDatabase(options.InMemoryDatabaseName));
                services.AddScoped(typeof(IRepository<>), typeof(EfRepository<>));
                break;

            case DatabaseProvider.SqlServer:
                var connectionString = configuration.GetConnectionString(DatabaseOptions.ConnectionStringName)
                    ?? throw new InvalidOperationException(
                        $"Connection string '{DatabaseOptions.ConnectionStringName}' is required when Database:Provider is SqlServer.");
                services.AddDbContext<LevelUpDbContext>(db => db.UseSqlServer(connectionString));
                services.AddScoped(typeof(IRepository<>), typeof(EfRepository<>));
                break;

            case DatabaseProvider.JsonFile:
                services.AddScoped(typeof(IRepository<>), typeof(JsonFileRepository<>));
                break;

            default:
                throw new InvalidOperationException($"Unsupported Database:Provider '{options.Provider}'.");
        }

        return services;
    }

    /// <summary>
    /// Prepares the configured storage on startup: creates the In-Memory database,
    /// applies SQL Server migrations, or creates the JSON data folder.
    /// </summary>
    public static async Task InitialiseDatabaseAsync(this IServiceProvider serviceProvider)
    {
        using var scope = serviceProvider.CreateScope();
        var services = scope.ServiceProvider;
        var options = services.GetRequiredService<IOptions<DatabaseOptions>>().Value;
        var logger = services.GetRequiredService<ILoggerFactory>().CreateLogger(typeof(DependencyInjection));

        logger.LogInformation("Using database provider {Provider}", options.Provider);

        switch (options.Provider)
        {
            case DatabaseProvider.InMemory:
                await services.GetRequiredService<LevelUpDbContext>().Database.EnsureCreatedAsync();
                break;

            case DatabaseProvider.SqlServer:
                var database = services.GetRequiredService<LevelUpDbContext>().Database;
                if (database.GetMigrations().Any())
                {
                    await database.MigrateAsync();
                }
                else
                {
                    logger.LogWarning(
                        "No EF Core migrations found. Add one before using SQL Server (see levelup-api/README.md).");
                }
                break;

            case DatabaseProvider.JsonFile:
                Directory.CreateDirectory(Path.GetFullPath(options.JsonDataDirectory));
                break;
        }
    }
}
