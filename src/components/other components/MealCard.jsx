import React from 'react';
import { FaHeart, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const MealCard = ({ meal }) => {
    return (
        <div className="max-w-sm mx-auto font-[Ubuntu] bg-white rounded-2xl shadow-md overflow-hidden border border-gray-400 hover:shadow-lg transition-all duration-300">
            {/* Image */}
            <div className="p-3 pb-0">
                <img
                    src={meal.imageUrl}
                    alt={meal.title}
                    className="w-full h-44 object-cover rounded-xl"
                />
            </div>

            {/* Content */}
            <div className="px-4 pb-4 pt-2 space-y-3">
                <hr className="border-gray-200" />

                {/* Title + Category */}
                <div className="flex justify-between items-center">
                    <h2 className="text-lg font-semibold text-gray-800">{meal.title}</h2>
                    <span className="text-[10px] font-medium bg-blue-100 text-blue-700 px-2 py-0.5 rounded-full capitalize">
                        {meal.category}
                    </span>
                </div>

                <hr className="border-gray-200" />

                {/* Description */}
                <p className="text-gray-600 text-xs leading-snug line-clamp-3">
                    {meal.description}
                </p>

                <hr className="border-gray-200" />

                {/* Rating + Price */}
                <div className="flex justify-between items-center text-sm">
                    <div className="flex items-center gap-1 text-yellow-600 font-medium">
                        <FaStar className="text-yellow-400 text-xs" />
                        {meal.rating}
                    </div>
                    <div className="font-semibold text-green-600">${meal.price}</div>
                </div>

                <hr className="border-gray-200" />

                {/* Date + Button */}
                <div className="flex justify-between items-center">
                    <span className="text-[10px] text-gray-400">
                        {new Date(meal.date).toLocaleDateString()}
                    </span>
                    <Link to={`/meal/${meal._id}`}>
                        <button
                            className="bg-[#034f39] text-white text-xs px-3 py-1 rounded-full hover:bg-[#04684e] transition-all duration-300 shadow-sm"
                        >
                            View Details
                        </button></Link>
                </div>
            </div>

            {/* Like Button */}
            <div className="flex justify-end items-center p-3 border-t">
                <button className="flex items-center gap-1 text-red-500 hover:text-red-600 text-sm transition duration-200 hover:scale-105">
                    <FaHeart className="text-base" /> {meal.like}
                </button>
            </div>
        </div>
    );
};

export default MealCard;
