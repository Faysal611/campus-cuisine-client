import React, { useContext } from 'react';
import Loading from '../shared components/Loading';
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../../axios/axios';
import { FaEnvelope, FaUserCircle, FaUtensils } from 'react-icons/fa';
import { AllContext } from '../../context/CreateContext';

const AdminProfile = () => {
    const {user, isAuthLoading} = useContext(AllContext)

    const {data:mealCount, isLoading} = useQuery({
        queryKey: ["data"],
        queryFn: async () => {
            const {data} = await axiosInstance(`/get-meal-count/${user.email}`)
            return data;
        },
        enabled: !!user
    })

    if(isAuthLoading || isLoading) return <Loading></Loading>

    return (
        <div className="max-w-md mx-auto mt-10 p-6 rounded-xl shadow-lg border bg-white text-[#034f1c]">
            <div className="flex flex-col items-center text-center gap-4">
                <img
                    src={user?.photoURL}
                    alt="Admin"
                    className="w-24 h-24 rounded-full border-4 border-[#034f1c] object-cover"
                />
                <h2 className="text-2xl font-bold flex items-center gap-2">
                    <FaUserCircle /> {user?.displayName || 'Admin'}
                </h2>
                <p className="text-sm flex items-center gap-2">
                    <FaEnvelope /> {user?.email}
                </p>
                <p className="text-lg font-semibold flex items-center gap-2">
                    <FaUtensils /> Meals Added: {mealCount}
                </p>
            </div>
        </div>
    );
};

export default AdminProfile;