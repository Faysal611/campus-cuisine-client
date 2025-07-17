import { Box, Modal } from '@mui/material';
import React, { useState } from 'react';
import AddUpcoming from "./AddUpcoming";
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../../axios/axios';
import Loading from '../shared components/Loading';
import { FaHeart } from 'react-icons/fa';
import { IoCheckmarkDoneSharp } from "react-icons/io5";
import toast from 'react-hot-toast';

const AddUpcomingMeals = () => {
    const [open, setOpen] = useState(false);
    const handleClose = () => setOpen(false);

    const {data:allMeals, isLoading, refetch} = useQuery({
        queryKey: ["mealsss"],
        queryFn: async() => {
            const {data} = await axiosInstance("/getUpcoming")
            return data;
        }
    })

    const handlePublish = async(meal) => {
        meal.date = new Date().toISOString().split("T")[0]
        const {data} = await axiosInstance.post("/publish", meal)
        if(data.acknowledged) {
            toast.success("Published Successfully!")
            refetch();
        }
    }

    if(isLoading) return <Loading></Loading>

    return (
        <div>
            <p className='text-4xl text-[#034f1c] font-bold mb-7'>Add and Publish Upcoming Meals</p>

            <div className='flex justify-end'>
                <button onClick={() => setOpen(true)} className='bg-[#034f1c] text-white px-4 py-2 rounded-xl text-lg cursor-pointer'>Add Upcoming Meal</button>
            </div>
            
            <div className="overflow-x-auto mt-6">
                <table className="table-auto w-full border border-gray-300">
                    <thead className="bg-green-100 text-[#034f1c]">
                        <tr>
                            <th className="px-4 py-2 border">Title</th>
                            <th className="px-4 py-2 border">Publish Date</th>
                            <th className="px-4 py-2 border">Description</th>
                            <th className="px-4 py-2 border">Likes</th>
                            <th className="px-4 py-2 border">Publish</th>
                        </tr>
                    </thead>
                    <tbody>
                        {allMeals.map((meal) => (
                            <tr key={meal._id} className="text-gray-800 hover:bg-green-50 h-15">
                                <td className="px-4 py-2 border font-semibold text-center">{meal.title}</td>
                                <td className="px-4 py-2 border text-center">{meal.date}</td>
                                <td className="px-4 py-2 border">{meal.description?.slice(0, 60)}...</td>
                                <td className="px-4 border flex items-center gap-1 justify-center py-[20px]">
                                    <FaHeart size={20} className="text-red-500" /> {meal.like}
                                </td>
                                <td className="px-4 py-2 border text-center">
                                    <button onClick={() => handlePublish(meal)}><IoCheckmarkDoneSharp size={28} className='text-[#034f1c] hover:opacity-70 duration-150 cursor-pointer' /></button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Modal
                open={open}
                onClose={handleClose}
                aria-labelledby="modal-modal-title"
                aria-describedby="modal-modal-description"
            >
                <Box sx={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    width: "70%",
                    bgcolor: 'background.paper',
                    borderRadius: 2,
                    boxShadow: 24,
                    p: 4,
                }}>
                    <div className="mb-6">
                       <AddUpcoming handleClose={handleClose}></AddUpcoming>
                    </div>
                </Box>
            </Modal>

        </div>
    );
};

export default AddUpcomingMeals;