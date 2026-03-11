import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Home from "../pages/Home";
import About from "../pages/About";
import Country from "../pages/Country";
import Contact from "../pages/Contact";
import App from "../App";
import ErrorPage from "../pages/ErrorPage";
import CountryDetails from "../pages/CountryDetails";


const AppRoutes = () => {

  const router = createBrowserRouter([
    {
      path: "/",
      Component: App,
      ErrorBoundary: ErrorPage,

      children: [
        {
          index: true,
          Component: Home
        },
        {
          path: "about",
          Component: About
        },
        {
          path: "country",
          Component: Country
        },
        {
          path: "contact",
          Component: Contact
        },
        {
          path: "country/:id",
          Component: CountryDetails
        }
      ]
    }
  ])

  return (
    <RouterProvider router={router} />
  )
}

export default AppRoutes;