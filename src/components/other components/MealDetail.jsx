import React, { useEffect, useState, useContext } from 'react';
import { axiosInstance } from '../../axios/axios'; // adjust this if you're using context
import { AllContext } from '../../context/CreateContext';
import { useParams } from 'react-router';
import toast from 'react-hot-toast';
import ReviewSection from './ReviewSection';
import { FaRegHeart } from "react-icons/fa";
import Loading from '../shared components/Loading';

const MealDetail = () => {
    const { id } = useParams(); // URL param (e.g. /meal/:id)
    const [meal, setMeal] = useState(null);
    const [likeCount, setLikeCount] = useState(0);
    const { user } = useContext(AllContext); // assuming you have user context
    const [alreadyLiked, setAlreadyLiked] = useState(false);
    const [profile, setProfile] = useState({});


    useEffect(() => {
        const fetchMeal = async () => {
            const { data } = await axiosInstance.get(`/meal/${id}`);
            const { data: profile } = await axiosInstance.get(`/getUser?email=${user?.email}`)
            setProfile(profile)
            setMeal(data);
            if (data?.likedUsers.includes(user.email)) {
                setAlreadyLiked(true)
            }
            setLikeCount(data.like || 0);
        };
        fetchMeal();
    }, [id, user, likeCount]);

    useEffect(() => {
        window.scroll({
            top: 0,
            behavior: "smooth"
        })
    }, [])

    const handleLike = async () => {
        if (!user) return toast.error("Please login to like", {
            style: {
                border: "1px solid gray"
            }
        });

        if (alreadyLiked) return toast.error("You can't do that!", {
            style: {
                border: "1px solid gray"
            }
        });

        await axiosInstance.patch(`/meal/like?id=${id}&email=${user.email}`);
        setLikeCount(prev => prev + 1);
    };

    const handleRequest = async () => {
        if (!user) return toast.error("Please login to request meal", {
            style: {
                border: "1px solid gray"
            }
        });

        if (profile.badge === "none") return toast.error("Please subscribe to request meal", {
            style: {
                border: "1px solid gray"
            }
        });

        const response = await axiosInstance.post('/mealRequest', {
            mealId: id,
            userEmail: user.email,
            status: "pending"
        });
        if (response.data.acknowledged) toast.success("Meal request sent!");
    };

    if (!meal) return <Loading></Loading>;

    return (
        <div className='mx-auto p-5 flex justify-center mt-10 mb-20'>
            <div className='w-full'>
                <h1 className='text-5xl font-bold text-[#034f39] w-max'>{meal.title}</h1>
                <img className='w-full outline outline-gray-400 max-h-96 object-cover my-4 rounded-xl' src={meal.imageUrl} alt={meal.title} />
            </div>
            <div className='mt-15 w-full ml-5'>
                <p><strong>Category:</strong> {meal.category}</p>
                <p><strong>Distributor name:</strong> {meal.email}</p>
                <p><strong>Posted on:</strong> {meal.date}</p>
                <p className='my-4 w-[70%]'><strong>Description:</strong> {meal.description}</p>
                <p><strong>Ingredients:</strong></p>
                <ul className='list-disc ml-6'>
                    {meal.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                </ul>
                <p className='my-2'><strong>Price:</strong> ${meal.price}</p>
                <p><strong>Rating:</strong> {meal.rating}</p>

                <div className='flex gap-4 my-4'>
                    <button onClick={handleLike} className={`bg-pink-600 flex gap-2 items-center hover:bg-pink-700 text-white py-2 px-4 rounded ${alreadyLiked ? "cursor-not-allowed opacity-70" : ""}`}>
                        <FaRegHeart size={25} /> <span>Like ({likeCount})</span>
                    </button>
                    <button onClick={handleRequest} className='bg-[#034f39] hover:bg-green-900 text-white py-2 px-4 rounded'>
                        🍽 Request Meal
                    </button>
                </div>
            </div>

            <ReviewSection mealId={id} />
        </div>
    );
};

export default MealDetail;
