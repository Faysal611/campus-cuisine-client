import React from 'react';
import Navbar from '../components/shared components/Navbar';
import Footer from '../components/shared components/Footer';
import { Outlet } from 'react-router';
import Banner from '../components/home components/Banner';

const DefaultLayout = () => {
    return (
        <div>
            <Navbar></Navbar>
            <Banner></Banner>
            <div className='max-w-[96%] mx-auto'>
                <Outlet></Outlet>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default DefaultLayout;