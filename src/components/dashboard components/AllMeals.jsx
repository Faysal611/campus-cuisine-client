// import React, { useState } from 'react';

import { useState } from "react";
import SortOptions from "../other components/SortOptions";
import { axiosInstance } from "../../axios/axios";
import { useQuery } from "@tanstack/react-query";
import Loading from "../shared components/Loading";
import MealsTable from "./MealsTable";
import toast from "react-hot-toast";

const AllMeals = () => {
    const [activeSort, setActiveSort] = useState("like");
    
        const handleSortClick = async (type) => {
            setActiveSort(type);
        };

        const getSortedMeal = async () => {
            const { data } = await axiosInstance(`/getSortedMeal/${activeSort}`)
            return data;
        }

        const {data:meals, isLoading, refetch} = useQuery({
            queryKey: ["meal", activeSort],
            queryFn: getSortedMeal
        })

        const onDelete = async (mealId) => {
            const {data} = await axiosInstance.delete(`/mealDelete/${mealId}`)
            if(data.deletedCount) {
                toast.success("Meal deleted successfully!!")
                refetch()
            }
            
        }

        if(isLoading) return <Loading></Loading>

    return (
        <div>
            <h1 className='text-4xl text-[#034f1c] font-bold mb-4'>All Meals</h1>
            <SortOptions handleSortClick={handleSortClick} activeSort={activeSort}></SortOptions>
            <MealsTable onDelete={onDelete} meals={meals}></MealsTable>
        </div>
    );
};

export default AllMeals;