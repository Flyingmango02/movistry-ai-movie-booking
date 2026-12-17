import { createBrowserRouter, Navigate } from "react-router";
import DashboardLayout from "../layouts/DashboardLayout";
import { MoviesPage, MovieDetailsPage } from "../pages/movies/index";
import { CustomerPage, CustomerDetailsPage } from "../pages/customers/index";
import { Booking } from "../pages/bookings/index";
import AuthLayout from "../layouts/AuthLayout";
import { LoginPage, RegisterPage } from "../pages/auth/index";
import { CinemaPage } from "../pages/cinemas/index";
import { EditHallsPage } from "../pages/halls/index";
import ProtectedRoute from "./ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: DashboardLayout,
    children: [
      {
        index: true,
        element: <Navigate to="/movies" replace />
      },
      {
        path: "movies",
        element: <ProtectedRoute allowedRoles={["Admin", "Customer"]} />,
        children: [
          { index: true, Component: MoviesPage },
          { path: ":id", Component: MovieDetailsPage }
        ]
      },
      {
        path: "customers",
        element: <ProtectedRoute allowedRoles={["Admin"]} />,
        children: [
          { index: true, Component: CustomerPage },
          { path: ":id", Component: CustomerDetailsPage }
        ]
      },
      {
        path: "bookings",
        element: <ProtectedRoute allowedRoles={["Admin", "Customer"]} />,
        children: [
          { index: true, Component: Booking },
        ]
      },
      {
        path: "cinemas",
        element: <ProtectedRoute allowedRoles={["Admin", "Customer"]}/>,
        children: [
          {index: true, Component: CinemaPage},
          {
            path: ":cinemaId",
            children: [
              {
                path: "halls",
                element: <ProtectedRoute allowedRoles={["Admin", "Customer"]}/>,
                children: [
                  {
                    path: "manage",
                    element: <ProtectedRoute allowedRoles={["Admin"]}/>,
                    children: [
                      {index: true, Component: EditHallsPage}
                    ]
                  }
                ]
              }
            ]
          }
        ]
      }
    ]
  },
  {
    path: "auth",
    Component: AuthLayout,
    children: [
      { index: true, element: <Navigate to="/auth/login" replace /> },
      { path: "login", Component: LoginPage },
      { path: "register", Component: RegisterPage }
    ]
  }
]);