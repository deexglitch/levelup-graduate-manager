import { getCurrentYear } from "../../utils/date.js";

/** "Level Up {year}" eyebrow, big title and the animated retro stripes. */
function PageHeading({ title }) {
  return (
    <div className="anim-fade-up">
      <p className="text-lg md:text-2xl">Level Up {getCurrentYear()}</p>
      <div className="flex items-center gap-6 md:gap-8">
        <h1 className="shrink-0 text-3xl sm:text-5xl md:text-7xl">{title}</h1>
        <div className="retro-stripes anim-stripes hidden h-8 flex-1 sm:block md:h-12" aria-hidden="true" />
      </div>
      <div className="retro-stripes anim-stripes mt-4 h-8 sm:hidden" aria-hidden="true" />
    </div>
  );
}

export default PageHeading;
