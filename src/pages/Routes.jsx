import { createBrowserRouter } from "react-router";
import Home from "./Home";
import MainLayout from "../layout/MainLayout";
import Cart from "./Cart";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        path: "cart",
        element: <Cart />
      }
    ]
  }
])