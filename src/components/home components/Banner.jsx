import React from 'react';
import { Fade } from 'react-awesome-reveal';

const Banner = () => {
    return (
        <div className='relative -top-[57px] w-screen h-svh'>
            <img src="./home.jpg" className='absolute -top-[54px] w-full h-full -z-10 object-cover' />
            <div className='relative z-20 flex flex-col md:flex-row justify-center items-center gap-10 md:gap-40 w-[90%] mx-auto top-[150px] md:top-[250px] text-center md:text-left'>
                <Fade delay={250} duration={1400}>
                    <div className='flex flex-col gap-6 items-center md:items-end'>
                        <p className='text-2xl sm:text-3xl md:text-5xl font-semibold text-[#066f29] text-outline'>
                            Get A Taste Of Homemade Meals In Your Campus Hotel!
                        </p>
                        <p className='text-sm sm:text-base md:text-xl text-white w-full md:w-11/12'>
                            Enjoy warm, delicious, and freshly prepared meals every day—just like home.
                            Our campus hotel kitchen brings you hygienic, nutritious food made with care,
                            perfect for students who miss the comfort of home-cooked dishes.
                        </p>
                    </div>
                </Fade>
            </div>
        </div>
    );
};

export default Banner;
