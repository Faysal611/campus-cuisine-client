import React from 'react';

const Banner = () => {
    return (
        <div className='relative -top-[57px] -z-10'>
            <img src="./banner-bg.svg" className='absolute scale-118 -z-10' />
            <div className='bg-gradient-to-br from-[#00000034] to-[#00000083] w-screen h-svh absolute -top-[53px] z-5'></div>
        </div>
    );
};

export default Banner;