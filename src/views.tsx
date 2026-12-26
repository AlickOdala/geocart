import React, { lazy } from "react";
import { createBrowserRouter } from "react-router-dom";
import ErrorPage from "./pages/errorPage";
import { galleryData } from "./common/galley";

const MainLayout = lazy(() => import("./layout/Layout"));
const HomePage = lazy(() => import("./pages/home/Home"));
const AboutPage = lazy(() => import("./pages/_about/about"));
const ServicePage = lazy(() => import("./pages/_servuces/layout"));
const ContactPage = lazy(() => import("./pages/_contact/Contact"));
const PortifolioPage = lazy(() => import("./pages/_portifolio/portifolio"));
const TeamPage = lazy(() => import("./pages/_team/team"));
const RenderPage = lazy(() => import("./pages/_sections/randomPages"));
const Loading = lazy (()=>import("./loading"))

export const views = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <ErrorPage />,
    loader: () => galleryData,
    children: [
      { index: true, element: <HomePage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/about", element: <AboutPage /> },
      { path: "/service", element: <ServicePage /> },
      { path: "/service/:id", element: <ServicePage /> },
      { path: "about/service/:id", element: <ServicePage /> },
      { path: "/contact", element: <ContactPage /> },
      { path: "/portifolio", element: <PortifolioPage /> },
      { path: "/portifolio/:id", element: <PortifolioPage /> },
      { path: "/team", element: <TeamPage /> },
      { path: "/team/:id", element: <TeamPage /> },
      { path: "/render/:id", element: <RenderPage /> },
      { path: "about/render/:id", element: <RenderPage /> },
      {path:"/loading", element:<Loading/>}
    ],
  },
]);
