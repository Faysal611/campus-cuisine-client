import React, { useEffect, useRef, useState } from 'react';
import { axiosInstance } from '../../axios/axios';
import HomeMealCard from "./HomeMealCard";
import { Fade } from 'react-awesome-reveal';

const MealTab = () => {
    const allMealsRef = useRef();
    const breakfastRef = useRef();
    const lunchRef = useRef();
    const dinnerRef = useRef();
    const [selected, setSelected] = useState("All Meals");
    const [allMeals, setAllMeals] = useState([]);

    const handleSelect = (e) => {
        setSelected(e.target.textContent)
        const allTabs = [allMealsRef.current, breakfastRef.current, lunchRef.current, dinnerRef.current];
        allTabs.forEach((tab) => {
            if (tab.textContent === e.target.textContent) {
                tab.style.backgroundColor = "#066f29";
                tab.style.color = "white"
                tab.style.border = "2px solid #066f29"
                tab.style.borderRight = "0px solid red"
                
            } else {
                tab.style.border = "2px solid #066f29"
                tab.style.backgroundColor = "white"
                tab.style.color = "black"
                tab.style.borderRight = "0px solid red"
                
            }
        })
    }

    useEffect(() => {
        const allTabs = [allMealsRef.current, breakfastRef.current, lunchRef.current, dinnerRef.current];
        allTabs.forEach((tab) => {
            if (tab.textContent === "All Meals") {
                tab.style.backgroundColor = "#066f29";
                tab.style.color = "white"
                tab.style.border = "2px solid #066f29"
                tab.style.borderRight = "0px solid red"
                
            } else {
                tab.style.border = "2px solid #066f29"
                tab.style.backgroundColor = "white"
                tab.style.color = "black"
                tab.style.borderRight = "0px solid red"
                
            }
        })
    }, [])

    useEffect(() => {
        const fetchData = async () => {
            const { data } = await axiosInstance.get(`/tabMeals/${selected}`)
            setAllMeals(data.slice(0,3))
        }
        fetchData()
    }, [selected])

    return (
        <Fade triggerOnce delay={50}>
            <div className='h-[550px] mt-[100px] mb-20 mx-auto'>
                <p className='text-5xl font-bold text-[#034f1c] text-center'>Checkout Today's Meals!</p>

                <div className='flex items-center mt-9 mx-5 relative max-sm:right-4'>

                    <div className='flex flex-col gap-12'>
                        <div ref={allMealsRef} onClick={handleSelect} className='bg-[#034f1c] text-xl max-sm:text-sm max-sm:px-3 max-sm:py-1 duration-200 rounded-bl-2xl rounded-tl-2xl text-white px-4 py-3 cursor-pointer'>All Meals</div>
                        <div ref={breakfastRef} onClick={handleSelect} className='bg-[#034f1c] text-xl max-sm:text-sm max-sm:px-3 max-sm:py-1 duration-200 rounded-bl-2xl rounded-tl-2xl text-white px-4 py-3 cursor-pointer'>Breakfast</div>
                        <div ref={lunchRef} onClick={handleSelect} className='bg-[#034f1c] text-xl max-sm:text-sm max-sm:px-3 max-sm:py-1 duration-200 rounded-bl-2xl rounded-tl-2xl text-white px-4 py-3 cursor-pointer'>Lunch</div>
                        <div ref={dinnerRef} onClick={handleSelect} className='bg-[#034f1c] text-xl max-sm:text-sm max-sm:px-3 max-sm:py-1 duration-200 rounded-bl-2xl rounded-tl-2xl text-white px-4 py-3 cursor-pointer'>Dinner</div>
                    </div>
                    <div className='bg-[#066f29] w-[88%] h-[590px] max-sm:h-[790px] rounded-2xl'>
                        <p className='text-2xl font-medium text-white mt-7 ml-24 max-sm:'>{selected}</p>
                        <div className='flex max-sm:flex-col max-sm:px-3 gap-10 max-sm:gap-3 justify-center items-center relative top-[43%] -translate-y-1/2'>
                            {allMeals.map(meal => <HomeMealCard meal={meal}></HomeMealCard>)}
                        </div>
                    </div>
                </div>

            </div>
        </Fade>
    );
};

export default MealTab;