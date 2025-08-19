import React from 'react';
import { Link } from 'react-router';

const MealCard = ({ meal }) => {
    const { title, imageUrl, price, rating } = meal;

    return (
        <div className="bg-white rounded-2xl shadow-md overflow-hidden w-[330px]">
            <img src={imageUrl} alt={title} className="h-[240px] w-full object-cover p-4" />
            <div className="p-4 flex flex-col gap-1">
                <h2 className="text-xl font-semibold text-gray-800 mb-2">{title}</h2>
                <div className="flex items-center justify-between mb-4 mx-4">
                    <span className="text-green-700 font-bold text-lg">${price}</span>
                    <span className="text-yellow-600 font-medium">⭐ {rating}</span>
                </div>
                <Link to={`meal/${meal._id}`}>
                    <button className="w-full cursor-pointer bg-green-800 hover:bg-green-900 text-white font-semibold py-2 px-4 rounded-lg transition duration-200">
                        View Details
                    </button>
                </Link>
            </div>
        </div>
    );
};

export default MealCard;
