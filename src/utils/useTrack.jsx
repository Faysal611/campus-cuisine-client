import React from 'react';
import { useLocation } from 'react-router';

const useTrack = () => {
    const location = useLocation();
    console.log(location.pathname);

    return (
        <div>
            
        </div>
    );
};

export default useTrack;