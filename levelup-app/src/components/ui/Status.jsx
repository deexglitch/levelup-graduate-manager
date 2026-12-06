/** Loading spinner (the rocket) and error message shared by the data pages. */
export function Loading({ label = "Loading..." }) {
  return (
    <div role="status" className="text-pixel flex items-center gap-3 py-16 text-2xl">
      <img src="/assets/icons/rocket_white.webp" alt="" className="anim-spin h-8 w-8" />
      {label}
    </div>
  );
}

export function ErrorMessage({ message, onRetry }) {
  return (
    <div role="alert" className="py-16">
      <p className="text-pixel text-2xl text-rocket-red">{message}</p>
      {onRetry && (
        <button type="button" onClick={onRetry} className="btn-pill mt-4 px-6 py-2 text-xl text-solar-gold">
          Try again
        </button>
      )}
    </div>
  );
}
