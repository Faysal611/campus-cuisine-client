import React from 'react';
import { Fade } from 'react-awesome-reveal';

const Banner = () => {
    return (
        <div className='relative -top-[57px] w-screen h-svh'>
            <img src="./home.jpg" className='absolute -top-[54px] w-full h-full -z-10 object-cover' />
            {/* <div className='bg-gradient-to-br from-[#00000041] to-[#0000009d] w-screen h-svh absolute -top-[53px] z-5 pointer-events-none'></div> */}
            <div className='relative z-20 justify-center flex gap-40 items-center w-[85%] left-22 top-[250px]'>

                <Fade delay={250} duration={1400}>
                    <div className='flex flex-col gap-6 items-end'>
                        <p className='text-5xl font-semibold text-[#066f29] text-outline'>Get A Taste Of Homemade Meals In Your Campus Hotel!</p>
                        <p className='text-xl text-white w-11/12 text-center mx-auto'>Enjoy warm, delicious, and freshly prepared meals every day—just like home. Our campus hotel kitchen brings you hygienic, nutritious food made with care, perfect for students who miss the comfort of home-cooked dishes.</p>
                    </div>
                </Fade>
                
            </div>
        </div>
    );
};

export default Banner;