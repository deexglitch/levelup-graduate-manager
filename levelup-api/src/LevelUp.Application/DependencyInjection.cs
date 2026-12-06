using LevelUp.Application.Graduates;
using Microsoft.Extensions.DependencyInjection;

namespace LevelUp.Application;

public static class DependencyInjection
{
    /// <summary>Registers Application layer services (use cases, validators, mappers, ...).</summary>
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        services.AddScoped<IGraduateService, GraduateService>();

        return services;
    }
}
