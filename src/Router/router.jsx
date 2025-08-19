import { createBrowserRouter } from "react-router";
import DefaultLayout from "../layouts/DefaultLayout";
import MealTab from "../components/home components/MealTab";
import Loading from "../components/shared components/Loading";
import Meals from "../components/other components/Meals";
import UpcomingMeals from "../components/other components/UpcomingMeals";
import SignUp from "../components/auth components/SignUp";
import Contact from "../components/other components/Contact";
import DashboardLayout from "../layouts/DashboardLayout";
import Profile from "../components/dashboard components/Profile";
import AddMeal from "../components/dashboard components/AddMeal";
import HomeLayout from "../components/home components/HomeLayout"
import CheckOutPage from "../components/other components/CheckOutPage";
import MealDetail from "../components/other components/MealDetail";
import RequestedMeal from "../components/dashboard components/RequestedMeal";
import AllMeals from "../components/dashboard components/AllMeals";
import MyReview from "../components/dashboard components/MyReview";
import AllReviews from "../components/dashboard components/AllReviews";
import ServeMeal from "../components/dashboard components/ServeMeals";
import AdminProfile from "../components/dashboard components/AdminProfile";
import AddUpcomingMeals from "../components/dashboard components/AddUpcomingMeals";
import PaymentHistory from "../components/dashboard components/PaymentHistory";
import ManageUsers from "../components/dashboard components/ManageUsers";
import UpcomingMealCardDetails from "../components/other components/UpcomingMealCardDetails"
import LogIn from "../components/auth components/LogIn";
import Private from "../components/shared components/Private";
import About from "../components/home components/About"
export const router = createBrowserRouter([
    {
        path: "/",
        Component: DefaultLayout,
        children: [
            {
                index: true,
                Component: HomeLayout,
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: "/meals",
                Component: Meals,
                hydrateFallbackElement: <Loading></Loading>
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
                path: "/login",
                Component: LogIn
            },
            {
                path: "/contact",
                Component: Contact
            },
            {
                path: "/about",
                Component: About
            },
            {
                path: "/checkout/:tier",
                element: <Private>
                    <CheckOutPage></CheckOutPage>
                </Private>
            },
            {
                path: "/meal/:id",
                Component: MealDetail,
            },
            {
                path: "/upcoming/:id",
                Component: UpcomingMealCardDetails
            }
        ]
    },
    {
        path: "/dashboard",
        Component: DashboardLayout,
        children: [
            {
                index: true,
                Component: Profile,
                
            },
            {
                path: "/dashboard/requestedmeals",
                Component: RequestedMeal
            },
            {
                path: "/dashboard/myprofile",
                Component: Profile
            },
            {
                path: "/dashboard/addmeal",
                Component: AddMeal
            },
            {
                path: "/dashboard/allmeals",
                Component: AllMeals
            },
            {
                path: "/dashboard/myreviews",
                Component: MyReview
            },
            {
                path: "/dashboard/allreviews",
                Component: AllReviews
            },
            {
                path: "/dashboard/servemeals",
                Component: ServeMeal
            },
            {
                path: "/dashboard/adminprofile",
                Component: AdminProfile
            },
            {
                path: "/dashboard/upcomingmeals",
                Component: AddUpcomingMeals
            },
            {
                path: "/dashboard/paymenthistory",
                Component: PaymentHistory
            },
            {
                path: "/dashboard/manageusers",
                Component: ManageUsers
            }
        ]
    }
])