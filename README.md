# Level Up Graduate Manager

A full-stack app for managing graduates, built for the Softserve Level Up practical assessment.

- **API:** C# ASP.NET Core (.NET 10), clean architecture, generic repository
- **App:** React 19 (JavaScript) + Vite, Tailwind CSS v4, React Router 7

You can create, view, update and delete graduates. Deleting is a soft delete: the record stays in the database and is hidden from the app.

## Project structure

```
levelup-graduate-manager/
├── levelup-api/       ASP.NET Core Web API
├── levelup-app/       React frontend
├── levelup-designs/   Design mock-ups (desktop and mobile)
└── Practical Assessment.pdf
```

### API (`levelup-api`)

```
src/
├── LevelUp.Domain/           Entities and core rules. No dependencies.
├── LevelUp.Application/      Use cases (GraduateService) and the interfaces they need.
├── LevelUp.Infrastructure/   Data access: EF Core and JSON file repositories.
└── LevelUp.Api/              Controllers, Program.cs, appsettings.
```

Dependencies point inwards: `Api -> Application -> Domain`, and `Infrastructure -> Application`. Controllers call the service, the service calls `IRepository<T>`, and only Infrastructure knows which database is in use.

### App (`levelup-app`)

```
src/
├── components/   Layout, navbar, logo, graduate form, delete dialog, status messages
├── pages/        One file per screen in the designs
├── routes/       paths.js (all URLs) and router.jsx
├── services/     apiClient.js (fetch wrapper) and graduateService.js
├── styles/       Theme tokens, fonts, reusable CSS classes
└── utils/        Date helpers
```

## Running it

You need the **.NET 10 SDK** and **Node.js**.

**1. Start the API**

```powershell
cd levelup-api
dotnet run --project src/LevelUp.Api --launch-profile http
```

The API runs at <http://localhost:5045>. Swagger UI is at <http://localhost:5045/swagger>.

**2. Start the app** (in a second terminal)

```powershell
cd levelup-app
npm install
npm run dev
```

The app runs at <http://localhost:5173>. Requests to `/api/*` are proxied to the API. If your API runs somewhere else, set `VITE_API_PROXY_TARGET` (see `levelup-app/.env.example`).

## Choosing a database

Set `Database:Provider` in `levelup-api/src/LevelUp.Api/appsettings.json` (or `appsettings.Development.json`):

| Provider    | Storage                                 | Notes |
|-------------|-----------------------------------------|-------|
| `InMemory`  | EF Core In-Memory database              | Default. Data resets when the API stops. |
| `SqlServer` | Microsoft SQL Server via EF Core        | Uses `ConnectionStrings:LevelUpDb` (LocalDB by default). Needs a migration, see below. |
| `JsonFile`  | One JSON file per entity in `App_Data/` | For example `App_Data/Graduates.json`. Folder set by `Database:JsonDataDirectory`. |

You can also override it without editing files:

```powershell
$env:Database__Provider = "JsonFile"; dotnet run --project src/LevelUp.Api --launch-profile http
```

### SQL Server migrations

```powershell
dotnet tool install --global dotnet-ef
cd levelup-api
dotnet ef migrations add InitialCreate --project src/LevelUp.Infrastructure --startup-project src/LevelUp.Api --output-dir Persistence/Migrations
```

Pending migrations are applied automatically when the API starts. Add a new migration whenever you change an entity or its configuration.

## API endpoints

| Method | Route                  | Description |
|--------|------------------------|-------------|
| POST   | `/api/graduates`       | Create a graduate (201, with a `Location` header) |
| GET    | `/api/graduates`       | List active (not deleted) graduates |
| GET    | `/api/graduates/{id}`  | Get one graduate (404 if missing or deleted) |
| PUT    | `/api/graduates/{id}`  | Update a graduate |
| DELETE | `/api/graduates/{id}`  | Soft delete (204) |

Invalid requests return 400 with the errors keyed by field name (for example `emailAddress`).

### Business rules

- `Age` is calculated by the API, as at the date the graduate was created. The client cannot set it.
- `DateCreated` and `DateEdited` are set by the API. `DateEdited` stays empty until the first update.
- First name, last name, email, phone number and date of birth are required. Text is trimmed.
- The email must be a valid email address, and the date of birth must be before today.
- Deleting does not change `DateEdited`.

## App pages

| Route                 | Page                   | API call |
|-----------------------|------------------------|----------|
| `/`                   | `HomePage`             | none |
| `/graduates`          | `ViewAllGraduatesPage` | `GET /api/graduates`, and `DELETE` from the confirm popup |
| `/graduates/create`   | `CreateGraduatePage`   | `POST /api/graduates` |
| `/graduates/:id`      | `ViewGraduatePage`     | `GET /api/graduates/{id}` |
| `/graduates/:id/edit` | `UpdateGraduatePage`   | `GET` and `PUT /api/graduates/{id}` |

## Theme

Brand colours and fonts are defined once in `levelup-app/src/styles/theme.css` and work in both Tailwind and plain CSS (Black Hole, Orbit Green, Solar Gold, Rocket Red, Lunar Blue, Alien Green, Stardust). Fonts are Orbitron and Micro 5, self-hosted from `public/assets/fonts`.

## Adding a new entity

1. Add the class to `LevelUp.Domain/Entities` and implement `IEntity`.
2. Add a `DbSet` to `LevelUpDbContext` and an `IEntityTypeConfiguration` in `Persistence/Configurations`.
3. Inject `IRepository<YourEntity>` where you need it. It is registered for every entity type, whichever provider is selected.
