using LevelUp.Application.Common.Interfaces;
using LevelUp.Domain.Entities;

namespace LevelUp.Application.Graduates;

public class GraduateService : IGraduateService
{
    private readonly IRepository<Graduate> _graduates;

    public GraduateService(IRepository<Graduate> graduates)
    {
        _graduates = graduates;
    }

    // TODO: Implement IGraduateService using _graduates.
}
