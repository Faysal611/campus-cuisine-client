import React from 'react';
import MealTab from './MealTab';
import Subscribe from './Subscribe';
import FAQ from "../home components/FAQ"
const HomeLayout = () => {
    return (
        <div>
            <MealTab></MealTab>
            <Subscribe></Subscribe>
            <FAQ></FAQ>
        </div>
    );
};

export default HomeLayout;