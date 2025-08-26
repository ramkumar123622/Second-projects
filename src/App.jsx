import { createBrowserRouter } from "react-router-dom";

import { RouterProvider } from "react-router-dom";

import RootLayOut from "./components/RootLayOut";
import NotFound from "./Pages/not-found/NotFound";

import Home from "./Pages/home/Home";
import Project from "./Pages/project/Project";
import About from "./Pages/about/About";
import Contact from "./Pages/contact/Contact";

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
          path: "/project",
          element: <Project />,
        },
        {
          path: "/about",
          element: <About />,
        },
        {
          path: "/contact",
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
