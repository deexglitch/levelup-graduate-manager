import { createBrowserRouter } from "react-router";
import MainLayout from "../components/layout/MainLayout.jsx";
import CreateGraduatePage from "../pages/CreateGraduatePage.jsx";
import HomePage from "../pages/HomePage.jsx";
import NotFoundPage from "../pages/NotFoundPage.jsx";
import UpdateGraduatePage from "../pages/UpdateGraduatePage.jsx";
import ViewAllGraduatesPage from "../pages/ViewAllGraduatesPage.jsx";
import ViewGraduatePage from "../pages/ViewGraduatePage.jsx";
import { paths } from "./paths.js";

export const router = createBrowserRouter([
  // The landing page has its own full-screen design, without the navbar.
  { path: paths.home, element: <HomePage /> },

  // Every other page shares the navbar layout.
  {
    element: <MainLayout />,
    children: [
      { path: paths.graduates, element: <ViewAllGraduatesPage /> },
      { path: paths.createGraduate, element: <CreateGraduatePage /> },
      { path: paths.viewGraduate(), element: <ViewGraduatePage /> },
      { path: paths.updateGraduate(), element: <UpdateGraduatePage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
]);
