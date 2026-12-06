using System.Net.Mail;
using LevelUp.Application.Common.Interfaces;
using LevelUp.Application.Common.Results;
using LevelUp.Domain.Entities;

namespace LevelUp.Application.Graduates;

public class GraduateService : IGraduateService
{
    private readonly IRepository<Graduate> _graduates;
    private readonly TimeProvider _timeProvider;

    public GraduateService(IRepository<Graduate> graduates, TimeProvider timeProvider)
    {
        _graduates = graduates;
        _timeProvider = timeProvider;
    }

    public async Task<ServiceResult<GraduateResponse>> CreateAsync(
        GraduateRequest request, CancellationToken cancellationToken = default)
    {
        var errors = Validate(request);
        if (errors.Count > 0)
        {
            return ServiceResult<GraduateResponse>.Invalid(errors);
        }

        var now = Now();
        var dateOfBirth = request.DateOfBirth!.Value;

        var graduate = new Graduate
        {
            GraduateId = Guid.NewGuid(),
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            EmailAddress = request.EmailAddress.Trim(),
            PhoneNumber = request.PhoneNumber.Trim(),
            DateOfBirth = dateOfBirth,
            Age = CalculateAge(dateOfBirth, DateOnly.FromDateTime(now)),
            DateCreated = now,
            DateEdited = null,
            IsDeleted = false,
        };

        await _graduates.AddAsync(graduate, cancellationToken);

        return ServiceResult<GraduateResponse>.Success(GraduateResponse.From(graduate));
    }

    public async Task<IReadOnlyList<GraduateResponse>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var graduates = await _graduates.GetAllAsync(g => !g.IsDeleted, cancellationToken);

        return graduates
            .OrderBy(g => g.DateCreated)
            .Select(GraduateResponse.From)
            .ToList();
    }

    public async Task<GraduateResponse?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var graduate = await _graduates.GetByIdAsync(id, cancellationToken);

        return graduate is null || graduate.IsDeleted ? null : GraduateResponse.From(graduate);
    }

    public async Task<ServiceResult<GraduateResponse>> UpdateAsync(
        Guid id, GraduateRequest request, CancellationToken cancellationToken = default)
    {
        var graduate = await _graduates.GetByIdAsync(id, cancellationToken);
        if (graduate is null || graduate.IsDeleted)
        {
            return ServiceResult<GraduateResponse>.NotFound();
        }

        // Validate before touching the entity so a bad request changes nothing.
        var errors = Validate(request);
        if (errors.Count > 0)
        {
            return ServiceResult<GraduateResponse>.Invalid(errors);
        }

        var dateOfBirth = request.DateOfBirth!.Value;

        graduate.FirstName = request.FirstName.Trim();
        graduate.LastName = request.LastName.Trim();
        graduate.EmailAddress = request.EmailAddress.Trim();
        graduate.PhoneNumber = request.PhoneNumber.Trim();
        graduate.DateOfBirth = dateOfBirth;

        // Age is "as at the date it was created", so it is recalculated against DateCreated
        // (it only changes here if the date of birth was corrected).
        graduate.Age = CalculateAge(dateOfBirth, DateOnly.FromDateTime(graduate.DateCreated));
        graduate.DateEdited = Now();

        await _graduates.UpdateAsync(graduate, cancellationToken);

        return ServiceResult<GraduateResponse>.Success(GraduateResponse.From(graduate));
    }

    public async Task<bool> DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        var graduate = await _graduates.GetByIdAsync(id, cancellationToken);
        if (graduate is null || graduate.IsDeleted)
        {
            return false;
        }

        // Soft delete only. Deleting is not an edit, so DateEdited is left alone.
        graduate.IsDeleted = true;
        await _graduates.UpdateAsync(graduate, cancellationToken);

        return true;
    }

    private Dictionary<string, string[]> Validate(GraduateRequest request)
    {
        var errors = new Dictionary<string, string[]>();

        if (string.IsNullOrWhiteSpace(request.FirstName))
        {
            errors["firstName"] = ["First name is required."];
        }

        if (string.IsNullOrWhiteSpace(request.LastName))
        {
            errors["lastName"] = ["Last name is required."];
        }

        if (string.IsNullOrWhiteSpace(request.EmailAddress))
        {
            errors["emailAddress"] = ["Email address is required."];
        }
        else if (!IsValidEmail(request.EmailAddress.Trim()))
        {
            errors["emailAddress"] = ["Email address is not a valid email address."];
        }

        if (string.IsNullOrWhiteSpace(request.PhoneNumber))
        {
            errors["phoneNumber"] = ["Phone number is required."];
        }

        if (request.DateOfBirth is null)
        {
            errors["dateOfBirth"] = ["Date of birth is required."];
        }
        else if (request.DateOfBirth.Value >= Today())
        {
            errors["dateOfBirth"] = ["Date of birth must be before today."];
        }

        return errors;
    }

    private static bool IsValidEmail(string email)
    {
        // MailAddress also accepts display names ("John <a@b.com>"), so the parsed address
        // must equal the input. Requiring a dot in the domain rejects "john@localhost".
        return MailAddress.TryCreate(email, out var parsed)
            && parsed.Address == email
            && parsed.Host.Contains('.');
    }

    private static int CalculateAge(DateOnly dateOfBirth, DateOnly asAt)
    {
        var age = asAt.Year - dateOfBirth.Year;
        if (asAt < dateOfBirth.AddYears(age))
        {
            age--;
        }

        return age;
    }

    private DateOnly Today() => DateOnly.FromDateTime(_timeProvider.GetUtcNow().UtcDateTime);

    /// <summary>
    /// The current UTC time to whole seconds. The Kind is left unspecified so it serialises
    /// like the example JSON (2024-10-17T05:50:06) with no fraction or "Z".
    /// </summary>
    private DateTime Now()
    {
        var utc = _timeProvider.GetUtcNow().UtcDateTime;
        return new DateTime(utc.Ticks - (utc.Ticks % TimeSpan.TicksPerSecond), DateTimeKind.Unspecified);
    }
}
