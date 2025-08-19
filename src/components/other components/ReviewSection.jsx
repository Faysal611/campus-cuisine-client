import React, { useEffect, useState, useContext } from 'react';
import { axiosInstance } from '../../axios/axios';
import { AllContext } from '../../context/CreateContext';
import { Rating } from '@mui/material';
import toast from 'react-hot-toast';

const ReviewSection = ({ mealId }) => {
    const [reviews, setReviews] = useState([]);
    const [text, setText] = useState("");
    const { user } = useContext(AllContext);
    const [star, setStar] = useState(4); 

    const handleChange = (event, newValue) => {
        setStar(newValue)
    }

    useEffect(() => {
        fetchReviews();
    }, [mealId]);

    const fetchReviews = async () => {
        const { data } = await axiosInstance.get(`/reviews/${mealId}`);
        setReviews(data);
    };

    const handleSubmit = async () => {
        if (!user) {
            toast.error("Please login to like", {
                style: {
                    border: "1px solid gray"
                }
            });
            return;
        }
        if (!text.trim()) return;

        await axiosInstance.post("/review", {
            mealId,
            userEmail: user.email,
            text,
            star
        });

        setText("");
        fetchReviews();
    };

    return (
        <div className="relative right-5 mt-10 w-1/2 h-max bg-gray-50 rounded-xl p-6 shadow-md border border-gray-400">
            <h2 className="text-2xl font-bold text-[#034f39] mb-4">
                Reviews ({reviews.length})
            </h2>

            {/* Textarea */}
            <div className="mb-6">
                <textarea
                    className="w-full border border-gray-300 rounded-lg p-3 focus:outline-[#034f39] resize-none"
                    rows="4"
                    placeholder="Write your review here..."
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                />
                <Rating onChange={handleChange} value={star} name="size-large" defaultValue={2} size="large" />
                <button
                    onClick={handleSubmit}
                    className="mt-2 cursor-pointer bg-[#034f39] hover:bg-green-900 text-white font-semibold px-5 py-2 rounded-lg transition duration-300"
                >
                    Post Review
                </button>
            </div>

            {/* Display reviews */}
            <div className="space-y-4">
                {reviews.length === 0 && (
                    <p className="text-gray-500 italic">No reviews yet.</p>
                )}
                {reviews.map((review, idx) => (
                    <div
                        key={idx}
                        className="border border-gray-400  bg-white p-4 rounded-lg shadow-sm"
                    >
                        <div className="text-sm text-[#034f39] mb-1 font-semibold">
                            {review.userEmail}
                        </div>
                        <Rating value={review.star} size='small'></Rating>
                        <p className="text-gray-800">{review.text}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ReviewSection;
