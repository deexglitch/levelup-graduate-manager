import { Link } from "react-router";
import { paths } from "../../routes/paths.js";

/** Level Up Experience logo, linking home. Shows the stripes-only mini logo on small screens. */
function Logo() {
  return (
    <Link to={paths.home} aria-label="Level Up Experience home" className="shrink-0">
      <picture>
        <source media="(min-width: 48rem)" srcSet="/assets/logos/level-up-logo.webp" width={1000} height={251} />
        <img
          src="/assets/logos/level-up-logo_mini.webp"
          width={184}
          height={250}
          alt=""
          className="h-10 w-auto md:h-14"
        />
      </picture>
    </Link>
  );
}

export default Logo;
