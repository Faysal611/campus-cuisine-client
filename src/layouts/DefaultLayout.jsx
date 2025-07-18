import React, { useContext } from 'react';
import Navbar from '../components/shared components/Navbar';
import Footer from '../components/shared components/Footer';
import { Outlet, useLocation } from 'react-router';
import Banner from '../components/home components/Banner';
import { AllContext } from '../context/CreateContext';
import Loading from '../components/shared components/Loading';
import FAQ from '../components/home components/FAQ';

const DefaultLayout = () => {
    const location = useLocation();
    const {isLoading} = useContext(AllContext);

    if(isLoading) {
        return <Loading></Loading>
    }

    return (
        <div>
            <Navbar></Navbar>
            {location.pathname === "/" && <Banner></Banner>}
            <div className='max-w-[96%] mx-auto'>
                <Outlet></Outlet>
            </div>
            <FAQ></FAQ>
            <Footer></Footer>
        </div>
    );
};

export default DefaultLayout;