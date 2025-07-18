import React, { useEffect, useState } from 'react';
import { CiSearch } from "react-icons/ci";
import { axiosInstance } from '../../axios/axios';
import MealCard from './MealCard';
import Loading from "../shared components/Loading";
import InfiniteScroll from 'react-infinite-scroll-component';

const Meals = () => {
    const [min, setMin] = useState(null)
    const [max, setMax] = useState(null)
    const [filterApplied, setFilterApplied] = useState(false)
    const [searchText, setSearchText] = useState("")
    const [categoryChecked, setCategoryChecked] = useState({
        breakfast: false,
        lunch: false,
        dinner: false,
    })
    const [meals, setMeals] = useState([]);
    const [page, setPage] = useState(1);
    const [hasMore, setHasMore] = useState(true);


    const handleCategory = (e) => {
        const { id, checked } = e.target
        setFilterApplied(true)
        setCategoryChecked(prev => ({
            ...prev,
            [id]: checked
        }));

    }

    const handleSubmit = () => {
        setMeals([]);
        setPage(1);
        fetchMeals(1, true);
    };

    useEffect(() => {
        window.scroll({
            top: 0,
            behavior: "smooth"
        })
    }, [])

    useEffect(() => {
        fetchMeals(1, true); // Load first page on mount
    }, []);

    const fetchMeals = async (page, reset) => {
        const filterObj = {
            min,
            max,
            searchText,
            categoryChecked,
            filterApplied,
            page: page,
            limit: 8
        }

        const {data} = await axiosInstance.post("/allMeals", filterObj)

        const {data:fetchedMeals, hasMore:fetchedHasMore} = data;
        setMeals(prev => reset ? fetchedMeals : [...prev,...fetchedMeals])
        setHasMore(fetchedHasMore)
        setPage(page + 1)
    }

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
                    <InfiniteScroll
                        dataLength={meals.length}
                        next={() => fetchMeals(page)}
                        hasMore={hasMore}
                        loader={<p className='text-center text-[#034f39] font-semibold'>Loading more meals...</p>}
                        endMessage={<p className='text-center text-gray-400'>You have seen all meals</p>}
                    >
                        <div className='grid grid-cols-4 gap-x-5 gap-y-7 p-7'>
                            {meals.map(meal => (
                                <MealCard key={meal._id} meal={meal} />
                            ))}
                        </div>
                    </InfiniteScroll>

                </div>
            </div>
        </div>
    );
};

export default Meals;