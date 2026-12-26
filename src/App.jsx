import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import BrandPage from "./pages/BrandPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: "brand/:brandName", element: <BrandPage /> },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
