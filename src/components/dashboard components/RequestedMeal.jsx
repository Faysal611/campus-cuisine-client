import React, { useContext } from 'react';
import { FaEye, FaHeart, FaStar, FaTrash } from 'react-icons/fa';
import { AllContext } from '../../context/CreateContext';
import Loading from "../shared components/Loading";
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../../axios/axios';
import { Link } from 'react-router';
import toast from 'react-hot-toast';

const RequestedMeal = () => {
    const {user, isLoading:authLoading} = useContext(AllContext);

    const {data:meals = [], isLoading, isError, refetch} = useQuery({
        queryKey: ["mealData", user?.email],
        queryFn: async() => {
            const { data } = await axiosInstance(`/get-reqested-meals/${user.email}`)
            return data;
        },
        enabled: !authLoading && !!user?.email
    })

    if(authLoading) return <Loading></Loading>
    if(isLoading) return <Loading></Loading>
    if(isError) return <p>Error happed</p>

    const handleDelete = async(mealId) => {
        const { data } = await axiosInstance.delete(`/deleteReq/${mealId}`)
        if (data.deletedCount) {
            refetch()
            toast.success("Deleted Successfully!!")
        }
    }

    return (
        <div>
            <h2 className='text-4xl text-[#034f1c] font-bold mb-7'>Requested Meals</h2>
            <div className="overflow-x-auto">
                <table className="min-w-full table-auto border border-gray-300 text-sm text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="px-4 py-2 bg-[#034f1c] text-white border">Title</th>
                            <th className="px-4 py-2 bg-[#034f1c] text-white border text-center">Likes & Rating</th>
                            <th className="px-4 py-2 bg-[#034f1c] text-white border text-center">Status</th>
                            <th className="px-4 py-2 bg-[#034f1c] text-white border text-center">Cancel Request</th>
                            <th className="px-4 py-2 bg-[#034f1c] text-white border text-center">View Details</th>
                        </tr>
                    </thead>
                    <tbody>
                        {meals.map(meal => (
                            <tr key={meal._id} className="hover:bg-gray-50">
                                <td className="px-4 py-2 border">{meal.title}</td>
                                <td className="px-4 py-2 border text-center flex items-center justify-center gap-1">
                                    <FaHeart className="text-red-500" /> {meal.like}
                                </td>
                                <td className="px-4 py-2 border text-center flex items-center justify-center gap-1">
                                    <FaStar className="text-yellow-500" /> {meal.rating}
                                </td>
                                <td className="px-4 py-2 border text-center">
                                    <span className="text-blue-600 font-medium">Pending</span>
                                </td>
                                <td className="px-4 py-2 border text-center">
                                    <button onClick={() => handleDelete(meal._id)} className="text-red-600 hover:text-red-800 transition">
                                        <div className='flex items-center gap-1 cursor-pointer'><FaTrash /><span>Delete</span></div>
                                    </button>
                                </td>
                                <td className="px-4 py-2 border text-center">
                                    <Link to={`/meal/${meal._id}`}>
                                        <button className="text-black hover:text-gray-700 transition">
                                            <div className='flex items-center gap-1 cursor-pointer'><FaEye /><span>View</span></div>
                                        </button>
                                    </Link>
                                </td>
                            </tr>
                        ))}
                        {meals.length === 0 && (
                            <tr>
                                <td colSpan="5" className="text-center py-4 text-gray-500">
                                    No requested meals found.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RequestedMeal;
