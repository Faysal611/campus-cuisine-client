import { RouterProvider } from "react-router";
import DefaultLayout from "./layouts/DefaultLayout";
import { createRoot } from "react-dom/client";
import { router } from "./Router/router";
import ContextProvider from "./context/ContextProvider";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
    <ContextProvider>
        <RouterProvider router={router}>
        </RouterProvider>
        <Toaster position="top-right"></Toaster>
    </ContextProvider>
)