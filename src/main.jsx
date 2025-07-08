import { RouterProvider } from "react-router";
import DefaultLayout from "./layouts/DefaultLayout";
import { createRoot } from "react-dom/client";
import { router } from "./Router/router";

createRoot(document.getElementById("root")).render(
    <RouterProvider router={router}></RouterProvider>
)