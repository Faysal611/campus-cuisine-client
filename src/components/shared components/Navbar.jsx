import React, { useEffect, useState } from 'react';
import { IoMdNotificationsOutline } from 'react-icons/io';
import { NavLink } from 'react-router';
import ProfileMenu from '../home components/ProfileMenu';
import Logo from './Logo';

const Navbar = () => {
    const [isWhite, setIsWhite] = useState(false);

    useEffect(() => {
        window.addEventListener("scroll", () => {
            if (window.scrollY === 0) {
                setIsWhite(false)
            } else {
                setIsWhite(true)
            }

        })
    }, [])
    console.log(isWhite)

    return (
        <div className={`flex justify-between items-center ${isWhite ? "bg-[#ffffff]" : "bg-transparent py-4"} w-screen duration-200 px-10 z-10 sticky top-0 ${isWhite ? "outline-gray-400 outline-2" : ""}`}>
            <div>
                <Logo isWhite={isWhite} height={78}></Logo>
            </div>
            <div className={`flex ${isWhite ? "gap-9" : "gap-14"} duration-200 font-[400] text-2xl`}>
                <NavLink>Home</NavLink>
                <NavLink>Meals</NavLink>
                <NavLink>Upcoming Meals</NavLink>
                <NavLink>Join Us</NavLink>
                <NavLink>About</NavLink>
            </div>
            <div className='flex items-center'>
                <IoMdNotificationsOutline size={27} />
                <ProfileMenu></ProfileMenu>
            </div>
            
        </div>
    );
};

export default Navbar;