import React from 'react';
import { useNavigate } from 'react-router';

const Logo = ({height, isWhite}) => {
    const navigate = useNavigate();

    const goHome = () => {
        navigate("/")
        window.scroll({
            top: 0,
            left: 0,
            behavior: "smooth"
        })
    }

    return (
        <div className='flex items-center' onClick={goHome}>
            <img src="./logo.png" alt="logo" style={{height: height}} />
            <p className={`flex flex-col relative right-2 text-xl -space-y-2 duration-600 ${isWhite ? "opacity-100" : "opacity-0"}`}>
                <span className='font-semibold text-[#045039]'>Campus</span><span className='text-[#045039]'>Cuisine</span>
            </p>
        </div>
    );
};

export default Logo;