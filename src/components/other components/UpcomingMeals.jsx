import { useQuery } from "@tanstack/react-query";
import { axiosInstance } from "../../axios/axios";
import Loading from "../shared components/Loading";
import UpcomingMealCard from "./UpcomingMealCard";
import { useEffect } from "react";
import useTrack from "../../utils/useTrack";


const UpcomingMeals = () => {
    const { data: upcomingMeals = [], isLoading } = useQuery({
        queryKey: ["upcoming"],
        queryFn: async () => {
            const { data } = await axiosInstance.get("/getUpcoming")
            return data;
        }
    })

    useTrack();

    useEffect(() => {
        window.scroll({
            top: 0,
            behavior: "smooth"
        })
    }, [])

    if (isLoading) return <Loading></Loading>

    return (
        <div>
            <h1 className='text-4xl text-[#034f1c] font-bold mb-10 mt-25 text-center'>All Upcoming Meals</h1>
            <div className="mb-20 flex max-sm:flex-col max-sm:mx-10 max-sm:gap-7 justify-between mx-24">
                {
                    upcomingMeals.map(meal => <UpcomingMealCard meal={meal}></UpcomingMealCard>)
                }
            </div>
        </div>
    );
};

export default UpcomingMeals;