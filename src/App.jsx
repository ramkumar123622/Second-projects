import { createBrowserRouter } from "react-router-dom";

import { RouterProvider } from "react-router-dom";

import About from "./Pages/about/About";
import Contact from "./Pages/contact/Contact";
import RootLayOut from "./components/RootLayOut";
import NotFound from "./Pages/not-found/NotFound";
import Menu from "./Pages/menu/Menu";
import Home from "./Pages/home/Home";

export default function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayOut />,
      children: [
        {
          index: true,
          element: <Home />,
        },
        {
          path: "about",
          element: <About />,
        },
        {
          path: "menu",
          element: <Menu />,
        },
        {
          path: "contact",
          element: <Contact />,
        },
      ],
    },
    {
      path: "*",
      element: <NotFound />,
    },
  ]);
  return (
    <div>
      <RouterProvider router={router} />;
    </div>
  );
}
