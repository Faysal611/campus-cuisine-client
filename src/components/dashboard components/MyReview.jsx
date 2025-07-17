import React, { useContext, useState } from 'react';
import { AllContext } from '../../context/CreateContext';
import Loading from '../shared components/Loading';
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '../../axios/axios';
import { FaEdit, FaEye, FaHeart, FaStar, FaTrash } from 'react-icons/fa';
import { Link } from 'react-router';
import toast from 'react-hot-toast';
import { Box, Modal, Rating, Typography } from '@mui/material';

const MyReview = () => {
    const { user, isLoading: authLoading } = useContext(AllContext)
    const [open, setOpen] = useState(false);
    const [star, setStar] = useState(4);
    const [text, setText] = useState("");
    const [selectedId, setSelectedId] = useState("");

    const { data: reviews = [], isLoading, refetch } = useQuery({
        queryKey: ["review"],
        queryFn: async () => {
            const { data } = await axiosInstance.get(`/allReviews/${user.email}`)
            return data;
        },
        enabled: !authLoading && !!user
    })

    const handleDelete = async (id) => {
        const { data } = await axiosInstance.delete(`/delete-review/${id}`)
        if (data.deletedCount) {
            refetch();
            toast.success("Review Deleted!!")
        }
    }

    const handleOpen = (id) => {
        setSelectedId(id)
        setOpen(true)
    }

    const handleClose = () => {
        setOpen(false)
    }



    const handleChange = (event, newValue) => {
        setStar(newValue)
    }

    const handleSubmit = async () => {    
            await axiosInstance.post(`/edit-review/${selectedId}`, {
                text,
                star
            });
            refetch();
            handleClose();
            setText("");
        };

    if (isLoading) return <Loading></Loading>

    return (
        <>
            <div className="p-4">
                <h2 className="text-xl font-bold mb-4">Meal Reviews</h2>
                <div className="overflow-x-auto">
                    <table className="min-w-full table-auto border border-gray-300 text-sm text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-4 py-2 border bg-[#034f1c] text-white">Title</th>
                                <th className="px-4 py-2 border bg-[#034f1c] text-white text-center">Likes</th>
                                <th className="px-4 py-2 border bg-[#034f1c] text-white text-center">Review</th>
                                <th className="px-4 py-2 border bg-[#034f1c] text-white text-center">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reviews.length > 0 ? (
                                reviews.map((review) => (
                                    <>
                                        <tr key={review._id} className="hover:bg-gray-50">
                                            <td className="px-4 py-2 border">{review.title}</td>
                                            <td className="px-4 py-2 border text-center flex items-center justify-center gap-1">
                                                <FaHeart size={20} className="text-red-500" /> {review.like}
                                            </td>
                                            <td className="px-4 py-2 border text-center">
                                                <div className="flex items-center justify-center gap-1">
                                                    <FaStar size={20} className="text-yellow-500" />
                                                    <span>{review.text}</span>
                                                </div>
                                            </td>
                                            <td className="px-4 py-2 border text-center">
                                                <div className="flex justify-center gap-4">
                                                    <button onClick={() => handleOpen(review._id)} className="text-gray-600 hover:text-[#034f1c] transition duration-200" title="Edit">
                                                        <FaEdit size={20} />
                                                    </button>
                                                    <button onClick={() => handleDelete(review._id)} className="text-gray-600 hover:text-[#034f1c] transition duration-200" title="Delete">
                                                        <FaTrash size={20} />
                                                    </button>
                                                    <button className="text-gray-600 hover:text-[#034f1c] transition duration-200" title="View Meal">
                                                        <Link to={`/meal/${review.mealId}`}><FaEye size={20} /></Link>
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>

                                        {/* modal */}
                                        
                                    </>

                                ))
                            ) : (
                                <tr>
                                    <td colSpan="4" className="text-center py-4 text-gray-500">
                                        No reviews found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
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
                    width: 400,
                    bgcolor: 'background.paper',
                    borderRadius: 2,
                    boxShadow: 24,
                    p: 4,
                }}>
                    <div className="mb-6">
                        <p className='text-2xl mb-2 text-[#034f1c] font-bold'>Edit Your Review</p>
                        <textarea
                            className="w-full border border-gray-400 rounded-lg p-3 focus:outline-[#034f39] resize-none"
                            rows="4"
                            placeholder="Write your review here..."

                            onChange={(e) => setText(e.target.value)}

                        />
                        <Rating onChange={handleChange} value={star} name="size-large" defaultValue={2} size="large" />
                        <button
                            onClick={() => handleSubmit()}
                            className="block mt-2 bg-[#034f39] cursor-pointer hover:bg-green-900 text-white font-semibold px-5 py-2 rounded-lg transition duration-300"
                        >
                            Confirm Edit
                        </button>
                    </div>
                </Box>
            </Modal>

        </>
    );
};

export default MyReview;