namespace LevelUp.Infrastructure.Options;

/// <summary>Which storage the repositories use. Set with <c>Database:Provider</c> in appsettings.</summary>
public enum DatabaseProvider
{
    /// <summary>EF Core In-Memory database. Data is lost when the API stops.</summary>
    InMemory,

    /// <summary>Microsoft SQL Server through EF Core. Uses the <c>LevelUpDb</c> connection string.</summary>
    SqlServer,

    /// <summary>One JSON file per entity type, stored in <see cref="DatabaseOptions.JsonDataDirectory"/>.</summary>
    JsonFile,
}

/// <summary>Bound from the <c>Database</c> section of appsettings.json.</summary>
public class DatabaseOptions
{
    public const string SectionName = "Database";
    public const string ConnectionStringName = "LevelUpDb";

    public DatabaseProvider Provider { get; set; } = DatabaseProvider.InMemory;

    public string InMemoryDatabaseName { get; set; } = "LevelUp";

    /// <summary>Folder for the JSON files. Relative paths are resolved from the API's working directory.</summary>
    public string JsonDataDirectory { get; set; } = "App_Data";
}
