import { useQuery } from '@tanstack/react-query';
import React, { useEffect, useState } from 'react';
import { CiSearch } from "react-icons/ci";
import { axiosInstance } from '../../axios/axios';
import MealCard from './MealCard';
import Loading from "../shared components/Loading";

const Meals = () => {
    const [min, setMin] = useState(null)
    const [max, setMax] = useState(null)
    const [filterApplied, setFilterApplied] = useState(false)
    const [searchText, setSearchText] = useState(null)
    const [categoryChecked, setCategoryChecked] = useState({
        breakfast: false,
        lunch: false,
        dinner: false,
    })

    const filterObj = {
        min,
        max,
        searchText,
        categoryChecked,
        filterApplied
    }

    const handleCategory = (e) => {
        const { id, checked } = e.target
        setFilterApplied(true)
        setCategoryChecked(prev => {
            prev[id] = checked
            console.log(prev)
            return prev
        })
    }

    const handleSubmit = () => {
        refetch()
    }

    const { data, isLoading, refetch } = useQuery({
        queryKey: ["meals"],
        queryFn: async () => {
            const { data } = await axiosInstance.post("/allMeals", filterObj)
            console.log(data)
            return data;
        }
    })

    useEffect(() => {
        window.scroll({
            top: 0,
            behavior: "smooth"
        })
    }, [])

    if (isLoading) return <Loading></Loading>;

    return (
        <div>
            <h1 className='text-4xl text-center mt-5 font-bold text-[#034f39]'>All Available Meals</h1>
            <div className='my-5 flex'>
                <div className='w-[10%]'>
                    <div className='my-8'>
                        <div className='text-2xl text-[#034f39] font-semibold'>Price Range</div>
                        <div className='flex justify-between gap-2 my-2'>
                            <input onChange={(e) => {
                                setMin(Number(e.target.value))
                                setFilterApplied(true)
                            }} className='border focus:outline-[#034f39] h-8 border-gray-400 pl-2 w-18 rounded-md' type="number" min={0} name="" id="" placeholder='Min' />
                            <input onChange={(e) => {
                                setMax(Number(e.target.value))
                                setFilterApplied(true)
                            }} className='border focus:outline-[#034f39] h-8 border-gray-400 pl-2 w-18 rounded-md' type="number" min={0} name="" id="" placeholder='Max' />
                        </div>
                    </div>
                    <div className='my-8'>
                        <p className='text-2xl text-[#034f39] font-semibold'>Category</p>
                        <div>
                            <div onChange={handleCategory} className='flex items-center gap-1'><input className='accent-[#034f39] h-4 w-4' type="checkbox" id="breakfast" /><label htmlFor="breakfast">Breakfast</label></div>
                            <div onChange={handleCategory} className='flex items-center gap-1'><input className='accent-[#034f39] h-4 w-4' type="checkbox" id="lunch" /><label htmlFor="lunch">Lunch</label></div>
                            <div onChange={handleCategory} className='flex items-center gap-1'><input className='accent-[#034f39] h-4 w-4' type="checkbox" id="dinner" /><label htmlFor="dinner">Dinner</label></div>
                        </div>
                    </div>

                </div>
                <div className='flex flex-col w-[90%]'>
                    <div className='flex items-center self-end'>
                        <input onChange={(e) => {
                            setSearchText(e.target.value)
                            setFilterApplied(true)
                        }} type="text" placeholder='search' className='border focus:outline-[#034f39] rounded-tl-lg rounded-bl-lg border-gray-400 pl-2 h-10 w-[300px]' />
                        <button onClick={handleSubmit} className='flex gap-2 bg-[#034f39] h-10 items-center px-3 rounded-tr-lg rounded-br-lg text-white'><CiSearch size={25} /><span className='text-xl'>Search</span></button>
                    </div>
                    <div className='grid grid-cols-4 gap-x-5 gap-y-7 p-7'>
                        {
                            data.map(meal => <MealCard meal={meal}></MealCard>)
                        }
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Meals;