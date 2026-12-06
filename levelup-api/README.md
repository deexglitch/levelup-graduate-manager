# Level Up API

ASP.NET Core (.NET 10) Web API, laid out with clean architecture and a generic repository.

## Project structure

```
levelup-api/
├── levelup-api.slnx
└── src/
    ├── LevelUp.Domain/           Entities and core rules. No dependencies.
    │   ├── Common/IEntity.cs
    │   └── Entities/Graduate.cs
    ├── LevelUp.Application/      Use cases and the interfaces they need. Depends on Domain.
    │   ├── Common/Interfaces/IRepository.cs
    │   ├── Graduates/            IGraduateService + GraduateService
    │   └── DependencyInjection.cs  -> AddApplication()
    ├── LevelUp.Infrastructure/   Data access. Implements Application interfaces.
    │   ├── Options/DatabaseOptions.cs
    │   ├── Persistence/          LevelUpDbContext, EF configurations, repositories
    │   └── DependencyInjection.cs  -> AddInfrastructure(), InitialiseDatabaseAsync()
    └── LevelUp.Api/              HTTP layer: controllers, Program.cs, appsettings.
```

Dependencies point inwards: `Api → Application → Domain`, and `Infrastructure → Application`.
Controllers talk to services, services talk to `IRepository<T>`, and only Infrastructure knows
which database is in use.

`IRepository<T>`, `EfRepository<T>` and `JsonFileRepository<T>` are empty: define the operations
you need on the interface, then implement them in both repositories.

## Running

```powershell
dotnet run --project src/LevelUp.Api --launch-profile http
```

Swagger UI opens at <http://localhost:5045/swagger>.

## Choosing a database

Set `Database:Provider` in `src/LevelUp.Api/appsettings.json` (or `appsettings.Development.json`):

| Provider    | Storage                                   | Notes |
|-------------|-------------------------------------------|-------|
| `InMemory`  | EF Core In-Memory database                | Default. Data resets when the API stops. |
| `SqlServer` | Microsoft SQL Server via EF Core          | Uses `ConnectionStrings:LevelUpDb` (LocalDB by default). Needs a migration, see below. |
| `JsonFile`  | One JSON file per entity in `App_Data/`   | e.g. `App_Data/Graduates.json`. Folder is set by `Database:JsonDataDirectory`. |

You can also override it without editing files:

```powershell
$env:Database__Provider = "JsonFile"; dotnet run --project src/LevelUp.Api --launch-profile http
```

### SQL Server migrations

Install the EF tool once:

```powershell
dotnet tool install --global dotnet-ef
```

Set `Database:Provider` to `SqlServer`, then from the `levelup-api` folder:

```powershell
dotnet ef migrations add InitialCreate --project src/LevelUp.Infrastructure --startup-project src/LevelUp.Api --output-dir Persistence/Migrations
```

Pending migrations are applied automatically when the API starts (`InitialiseDatabaseAsync`).
Add a new migration whenever you change an entity or its configuration.

## Adding a new entity

1. Add the class to `LevelUp.Domain/Entities` and implement `IEntity`.
2. Add a `DbSet` to `LevelUpDbContext` and an `IEntityTypeConfiguration` in `Persistence/Configurations`.
3. Inject `IRepository<YourEntity>` wherever you need it. It is registered for every entity type,
   whichever provider is selected.
