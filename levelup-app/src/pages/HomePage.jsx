import { Link } from "react-router";
import { paths } from "../routes/paths.js";

/** Landing page. Design: levelup-designs/{desktop,mobile}/landing_home_page.png */
function HomePage() {
  return (
    <main className="relative flex flex-1 flex-col overflow-hidden bg-space">
      <img
        src="/assets/logos/softserve-logo.webp"
        width={937}
        height={300}
        alt="Softserve"
        className="anim-fade-up relative z-10 mx-auto mt-10 h-12 w-auto md:h-16"
      />

      <div className="relative z-10 flex flex-1 flex-col justify-center gap-8 px-6 pb-40 pt-10 md:px-16 md:pb-24">
        <img
          src="/assets/logos/time-to-level-up.webp"
          width={884}
          height={512}
          alt="Time to Level Up! The Graduate Experience"
          className="anim-fade-up w-full max-w-xs sm:max-w-md md:max-w-2xl"
        />

        <Link
          to={paths.graduates}
          className="btn-pill anim-fade-up flex w-fit items-center gap-4 border-rocket-red bg-rocket-red px-8 py-3 text-2xl text-orbit-green md:text-3xl"
          style={{ animationDelay: "200ms" }}
        >
          View graduates
          <img src="/assets/icons/rocket_white.webp" alt="" className="h-6 w-auto" />
        </Link>
      </div>

      <img
        src="/assets/illustrations/cover.webp"
        width={1800}
        height={1800}
        alt=""
        className="anim-float pointer-events-none absolute -bottom-10 right-0 z-0 w-[70%] max-w-[44rem] md:w-[55%]"
      />
      <div className="retro-stripes anim-stripes absolute bottom-16 left-0 z-0 h-20 w-full md:bottom-20 md:h-14" aria-hidden="true" />
    </main>
  );
}

export default HomePage;
