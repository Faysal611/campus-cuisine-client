import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div>
            <div>
                <img src="./logo.png" alt="logo" className='h-16' />
            </div>
            <div>
                <NavLink>Home</NavLink>
                <NavLink>Meals</NavLink>
                <NavLink>Upcoming Meals</NavLink>
                <NavLink>Join Us</NavLink>
                <NavLink>About</NavLink>
            </div>
            <div></div>
        </div>
    );
};

export default Navbar;