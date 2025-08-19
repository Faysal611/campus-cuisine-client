import sushi from "../../../public/Sushi.json";
import Lottie from 'lottie-react';
import React from 'react';

const Loading = ({height = "100svh"}) => {
    return (
        <div className={`flex justify-center items-center`} style={{height: `${height}`}}>
            <Lottie style={{width: "400px", height: "400px"}} animationData={sushi}></Lottie>
        </div>
    );
};

export default Loading;