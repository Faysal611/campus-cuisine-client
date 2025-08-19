import React from 'react';
import { FaHeart, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const MealCard = ({ meal }) => {
    return (
        <div className="max-w-sm font-[Ubuntu] bg-white rounded-2xl shadow-[0_5px_20px_gray] overflow-hidden border border-gray-200 hover:shadow-xl transition-all duration-300">

            {/* Image */}
            <div className="relative group">
                <img
                    src={meal.imageUrl}
                    alt={meal.title}
                    className="w-full h-48 object-cover rounded-t-2xl transform group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 bg-blue-100 text-blue-700 text-sm font-medium px-2 py-0.5 rounded-full capitalize">
                    {meal.category}
                </span>
            </div>

            {/* Content */}
            <div className="px-4 py-3 space-y-3">

                {/* Title */}
                <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
                    {meal.title}
                </h2>

                {/* Description */}
                <p className="text-gray-600 text-xs leading-snug line-clamp-3">
                    {meal.description}
                </p>

                {/* Rating + Price */}
                <div className="flex justify-between items-center">
                    <div className="flex gap-1 text-yellow-600 font-medium">
                        <FaStar className="text-yellow-400" size={19} />
                        <span>{meal.rating}</span>
                    </div>
                    <div className="font-semibold text-[#034f39]">${meal.price}</div>
                </div>

                {/* Date + Button */}
                <div className="flex justify-between items-center pt-2">
                    <span className="text-[12px] text-gray-500">
                        {new Date(meal.date).toLocaleDateString()}
                    </span>
                    <Link to={`/meal/${meal._id}`}>
                        <button className="bg-[#034f39] text-white text-xs px-4 py-1.5 rounded-full shadow-md hover:bg-[#04684e] hover:shadow-lg transform hover:scale-105 transition-all duration-300">
                            View Details
                        </button>
                    </Link>
                </div>
            </div>

            {/* Like Button */}
            <div className="flex justify-end items-center p-3 border-t bg-gray-50">
                <button className="flex items-center gap-1 text-red-500 hover:text-red-600 text-sm font-medium transition transform hover:scale-110">
                    <FaHeart className="text-base" /> {meal.like}
                </button>
            </div>
        </div>
    );
};

export default MealCard;
