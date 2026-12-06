using LevelUp.Application.Graduates;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;

namespace LevelUp.Application;

public static class DependencyInjection
{
    /// <summary>Registers Application layer services (use cases, validators, mappers, ...).</summary>
    public static IServiceCollection AddApplication(this IServiceCollection services)
    {
        // Lets the service ask for "now" through an abstraction, so the rules are easy to test.
        services.TryAddSingleton(TimeProvider.System);

        services.AddScoped<IGraduateService, GraduateService>();

        return services;
    }
}
