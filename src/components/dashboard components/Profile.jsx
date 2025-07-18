import React, { useContext, useEffect, useState } from 'react';
import { FaCrown } from "react-icons/fa";
import { axiosInstance } from '../../axios/axios';
import Loading from '../shared components/Loading';
import { AllContext } from '../../context/CreateContext';
import { Navigate} from 'react-router';

const ProfileCard = () => {
    const [user, setUser] = useState(null);
    const { isLoading, user: contextUser } = useContext(AllContext);
    const [profile, setProfile] = useState({});

    useEffect(() => {
        const fetchUser = async () => {
            if (!contextUser?.email) return; // ✅ wait for contextUser to load

            try {
                const { data } = await axiosInstance.get(`/getUser?email=${contextUser.email}`);
                setUser(data);
            } catch (error) {
                console.error("Failed to fetch user:", error);
            }
        };

        fetchUser();
    }, [contextUser]); // ✅ re-run when contextUser is ready

    useEffect(() => {
        const fetch = async() => {
            const { data: profile } = await axiosInstance.get(`/getUser?email=${user?.email}`)
            setProfile(profile)
        }
        fetch()
    }, [profile])

    const badgeColors = {
        Silver: 'text-gray-400 border-gray-400',
        Gold: 'text-yellow-500 border-yellow-500',
        Platinum: 'text-purple-500 border-purple-500',
    };

    const badgeColorClass = badgeColors[user?.badge] || 'text-gray-500 border-gray-500';

    if (isLoading || !user) return <Loading />; // ✅ render loading correctly
    if(profile.role === "admin") return <Navigate to={"/dashboard/adminprofile"}></Navigate>

    return (
        
        <>
            <p className='text-4xl text-[#034f1c] font-bold'>Profile Details</p>
            <div className=" mx-auto mt-10 bg-white shadow-lg rounded-2xl p-6 text-center">
            <img
                src={user.photoURL}
                alt={user.username}
                className="w-32 h-32 object-cover rounded-full mx-auto border-4 border-gray-200 shadow"
            />
            <h2 className="mt-4 text-2xl font-bold text-gray-800">{user.username}</h2>
            <p className="text-gray-600 text-sm">{user.email}</p>

            <div className={`mt-4 inline-flex items-center gap-2 px-4 py-1 border rounded-full text-sm font-semibold ${badgeColorClass}`}>
                <FaCrown />
                <span>{user.badge}</span>
            </div>
        </div>
        </>
    );
};

export default ProfileCard;
