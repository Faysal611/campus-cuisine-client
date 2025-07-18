import React from 'react';
import { AllContext } from '../../context/CreateContext';
import { Navigate } from 'react-router';
import { auth } from '../../../firebase.config';

const Private = ({children}) => {
    const user = auth.currentUser;

    if(!user) return <Navigate to={"/login"}></Navigate>
    return children
};

export default Private;