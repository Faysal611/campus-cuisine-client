import { createBrowserRouter } from "react-router";
import DefaultLayout from "../layouts/DefaultLayout";
import MealTab from "../components/home components/MealTab";
import Loading from "../components/shared components/Loading";
import Meals from "../components/other components/Meals";
import UpcomingMeals from "../components/other components/UpcomingMeals";
import SignUp from "../components/auth components/SignUp";
import Contact from "../components/other components/Contact";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: DefaultLayout,
        children: [
            {
                index: true,
                Component: MealTab
            },
            {
                path: "/meals",
                Component: Meals
            },
            {
                path: "/upcomingMeals",
                Component: UpcomingMeals
            },
            {
                path: "/signup",
                Component: SignUp
            },
            {
                path: "/contact",
                Component: Contact
            }
        ]
    },
    {
        path: "/loading",
        Component: Loading
    }
])