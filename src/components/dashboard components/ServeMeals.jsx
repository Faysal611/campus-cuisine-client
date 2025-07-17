import { useQuery } from '@tanstack/react-query';
import React from 'react';
import { axiosInstance } from '../../axios/axios';
import { FaUtensils } from 'react-icons/fa';
import Loading from '../shared components/Loading';
import toast from 'react-hot-toast';

const ServeMeals = () => {

    const { data: allReq, isLoading, refetch } = useQuery({
        queryKey: ["review"],
        queryFn: async () => {
            const { data } = await axiosInstance("/requested-meals")
            return data;
        }
    })

    const onServe = async (reqId) => {
        const { data } = await axiosInstance.post("/change-status", { reqId })
        if (data.modifiedCount) {
            toast.success("Meal Delivered!")
            refetch()
        }
    }

    if (isLoading) return <Loading></Loading>

    return (
        <div className="p-6 overflow-x-auto">
            <table className="min-w-full border border-gray-300 text-sm text-left">
                <thead className="bg-emerald-900 text-white">
                    <tr>
                        <th className="px-4 py-2 border">Meal Title</th>
                        <th className="px-4 py-2 border">User Email</th>
                        <th className="px-4 py-2 border">Status</th>
                        <th className="px-4 py-2 border">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {allReq.map(({ req, mealData }) => {

                        console.log(req.status)
                        return(
                    <tr key={req._id} className="hover:bg-gray-50">
                        <td className="px-4 py-2 border">{mealData.title}</td>
                        <td className="px-4 py-2 border">{req.userEmail}</td>
                        <td className="px-4 py-2 border capitalize">{req.status}</td>
                        <td className="px-4 py-2 border">
                            <button
                                onClick={() => onServe(req._id)}
                                disabled={req.status === "delivered " ? true : false}
                                className={`flex items-center gap-2 bg-emerald-900 text-white px-3 py-1 rounded hover:bg-emerald-700 transition disabled:cursor-not-allowed`}
                            >
                                <FaUtensils /> Serve
                            </button>
                        </td>
                    </tr>
                    )
})}
                </tbody>
            </table>
        </div>
    );
};

export default ServeMeals;