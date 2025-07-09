import { createBrowserRouter } from "react-router";
import DefaultLayout from "../layouts/DefaultLayout";
import MealTab from "../components/home components/MealTab";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: DefaultLayout,
        children: [
            {
                index: true,
                Component: MealTab
            }
        ]
    }
])