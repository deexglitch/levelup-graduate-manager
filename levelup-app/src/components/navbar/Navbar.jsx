import { Link, matchPath, useLocation } from "react-router";
import { paths } from "../../routes/paths.js";
import Logo from "../logo/Logo.jsx";

const isCreatePage = (pathname) => matchPath(paths.createGraduate, pathname) !== null;

/** Each link decides for itself whether it is the active one for the current URL. */
const navItems = [
  {
    label: "Home",
    to: paths.home,
    isActive: (pathname) => pathname === paths.home,
  },
  {
    // Also highlighted on the view and update pages, which belong to the list.
    label: "Graduate List",
    to: paths.graduates,
    isActive: (pathname) => pathname.startsWith(paths.graduates) && !isCreatePage(pathname),
  },
  {
    label: "Create Graduate",
    to: paths.createGraduate,
    isActive: isCreatePage,
  },
];

/** Top navigation shown on every page except the landing page. */
function Navbar() {
  const { pathname } = useLocation();

  return (
    <header className="px-6 pt-10 md:px-16 md:pt-12">
      <nav
        aria-label="Main"
        className="flex items-center justify-between gap-6 border-b border-stardust pb-6 md:pb-7"
      >
        <Logo />

        <ul className="flex items-center gap-5 sm:gap-10 lg:gap-28">
          {navItems.map((item) => {
            const active = item.isActive(pathname);

            return (
              <li key={item.to}>
                <Link
                  to={item.to}
                  aria-current={active ? "page" : undefined}
                  className={`text-pixel text-sm whitespace-nowrap transition-colors duration-200 hover:text-solar-gold sm:text-xl md:text-3xl ${
                    active ? "text-solar-gold" : "text-orbit-green"
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
