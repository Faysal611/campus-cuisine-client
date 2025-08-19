import React, { useContext, useEffect, useState } from 'react';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { Link, NavLink, useLocation } from 'react-router';
import ProfileMenu from '../home components/ProfileMenu';
import Logo from './Logo';
import { AllContext } from '../../context/CreateContext';
import { Button } from '@mui/material';

const Navbar = () => {
    const [isWhite, setIsWhite] = useState(false);
    const {user} = useContext(AllContext)
    const location = useLocation();

    useEffect(() => {
        window.addEventListener("scroll", () => {
            if (window.scrollY === 0) {
                setIsWhite(false)
            } else {
                setIsWhite(true)
            }

        })
    }, [])

    return (
        <div className={`flex z-50 relative justify-between items-center ${isWhite ? "bg-[#ffffff]" : "bg-transparent py-4"} w-screen duration-200 px-10 z-10 sticky top-0 ${isWhite ? "outline-gray-400 outline-2" : ""}`}>
            <div>
                <Logo isWhite={isWhite} height={ 78 }></Logo>
            </div>
            <div className={`flex ${isWhite ? "gap-9" : "gap-14"} duration-300 font-[400] text-2xl`}>
                <NavLink className={({isActive}) => `relative ${isActive ? "after:w-full after:h-2" : "after:w-0"} ${isWhite ? "text-black" : location.pathname === "/" ? "text-white" : "text-black"} duration-700 after:absolute after:left-0 after:-bottom-[6px] hover:after:w-full after:duration-200 after:h-1 after:bg-[#034f39] after:rounded-lg`} to={"/"}>Home</NavLink>
                <NavLink className={({isActive}) => `relative ${isActive ? "after:w-full after:h-2" : "after:w-0"} ${isWhite ? "text-black" : location.pathname === "/" ? "text-white" : "text-black"} duration-700 after:absolute after:left-0 after:-bottom-[6px] hover:after:w-full after:duration-200 after:h-1 after:bg-[#034f39] after:rounded-lg`} to={"/meals"}>Meals</NavLink>
                <NavLink className={({isActive}) => `relative ${isActive ? "after:w-full after:h-2" : "after:w-0"} ${isWhite ? "text-black" : location.pathname === "/" ? "text-white" : "text-black"} duration-700 after:absolute after:left-0 after:-bottom-[6px] hover:after:w-full after:duration-200 after:h-1 after:bg-[#034f39] after:rounded-lg`} to={"upcomingMeals"}>Upcoming Meals</NavLink>
                <NavLink className={({isActive}) => `relative ${isActive ? "after:w-full after:h-2" : "after:w-0"} ${isWhite ? "text-black" : location.pathname === "/" ? "text-white" : "text-black"} duration-700 after:absolute after:left-0 after:-bottom-[6px] hover:after:w-full after:duration-200 after:h-1 after:bg-[#034f39] after:rounded-lg`} to={"/contact"}>Contact Us</NavLink>
                <NavLink className={({isActive}) => `relative ${isActive ? "after:w-full after:h-2" : "after:w-0"} ${isWhite ? "text-black" : location.pathname === "/" ? "text-white" : "text-black"} duration-700 after:absolute after:left-0 after:-bottom-[6px] hover:after:w-full after:duration-200 after:h-1 after:bg-[#034f39] after:rounded-lg`} to={"/about"}>About</NavLink>
            </div>
            <div className='flex gap-2 items-center'>
                {user ? <ProfileMenu></ProfileMenu> : <Link to={"/signUp"} className=' px-4 py-2 bg-[#185846] text-white rounded-2xl ml-3 text-xl'>Join Us</Link>}
            </div>
            
        </div>
    );
};

export default Navbar;