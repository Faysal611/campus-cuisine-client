import { RouterProvider } from "react-router";
import DefaultLayout from "./layouts/DefaultLayout";
import { createRoot } from "react-dom/client";
import { router } from "./Router/router";
import ContextProvider from "./context/ContextProvider";
import { Toaster } from "react-hot-toast";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
    <QueryClientProvider client={queryClient}>
        <ContextProvider>
            <RouterProvider router={router}>
            </RouterProvider>
            <Toaster position="top-right"></Toaster>
        </ContextProvider>
    </QueryClientProvider>
)