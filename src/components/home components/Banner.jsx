import React from 'react';

const Banner = () => {
    return (
        <div className='relative -top-[57px]'>
            <img src="./banner-bg.svg" className='absolute scale-118 -z-10' />
            <div className='bg-gradient-to-br from-[#00000041] to-[#0000008e] w-screen h-svh absolute -top-[53px] z-5 pointer-events-none'></div>
            <div className='relative z-20 justify-center flex gap-40 items-center w-[85%] top-[170px] mx-auto'>

                <div className='flex flex-col gap-6 items-end'>
                    <p className='text-5xl font-bold text-[#034f1c] text-outline'>Get A Taste Of Homemade Meals In Your Campus Hotel!</p>
                    <p className='text-xl text-white black-outline'>Enjoy warm, delicious, and freshly prepared meals every day—just like home. Our campus hotel kitchen brings you hygienic, nutritious food made with care, perfect for students who miss the comfort of home-cooked dishes. Whether you're grabbing a quick bite or sitting down for a full meal, we’ve got you covered with love and flavor in every bite.</p>
                    <div className='flex'>
                        <input className='bg-white pr-20 py-5 rounded-bl-2xl rounded-tl-2xl pl-3 text-xl focus:outline-0' type="text" name="" id="" placeholder='Find a dish for you' />
                        <button className='px-5 py-5 bg-[#034f1c] text-white font-bold rounded-tr-2xl rounded-br-2xl'>Search</button>
                    </div>
                </div>
                
            </div>
        </div>
    );
};

export default Banner;