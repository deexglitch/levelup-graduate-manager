namespace LevelUp.Application.Common.Results;

public enum ResultStatus
{
    Success,
    NotFound,
    Invalid,
}

/// <summary>
/// The outcome of a use case. Lets the service report "not found" and "invalid" to the
/// controller without throwing exceptions or knowing anything about HTTP.
/// </summary>
public sealed class ServiceResult<T>
{
    private ServiceResult(ResultStatus status, T? value, IReadOnlyDictionary<string, string[]>? errors)
    {
        Status = status;
        Value = value;
        Errors = errors ?? new Dictionary<string, string[]>();
    }

    public ResultStatus Status { get; }

    public T? Value { get; }

    /// <summary>Validation messages keyed by property name. Empty unless <see cref="Status"/> is Invalid.</summary>
    public IReadOnlyDictionary<string, string[]> Errors { get; }

    public static ServiceResult<T> Success(T value) => new(ResultStatus.Success, value, null);

    public static ServiceResult<T> NotFound() => new(ResultStatus.NotFound, default, null);

    public static ServiceResult<T> Invalid(IReadOnlyDictionary<string, string[]> errors) =>
        new(ResultStatus.Invalid, default, errors);
}
