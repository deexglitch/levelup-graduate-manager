import { Outlet } from "react-router";
import Navbar from "../navbar/Navbar.jsx";

/** Shared layout for every page except the landing page: navbar on top, page content below. */
function MainLayout() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
