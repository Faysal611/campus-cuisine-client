import React from 'react';
import { FaThumbsUp, FaStar, FaTrash, FaEye } from 'react-icons/fa';
import { Link } from 'react-router';

const MealsTable = ({ meals, onDelete }) => {

    return (
        <div className="overflow-x-auto mt-4">
            <table className="min-w-full border border-gray-300 rounded">
                <thead>
                    <tr className="bg-[#034f1c] text-white">
                        <th className="p-3 border border-gray-300">Title</th>
                        <th className="p-3 border border-gray-300">Likes & Rating</th>
                        <th className="p-3 border border-gray-300">Distributor</th>
                        <th className="p-3 border border-gray-300">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {meals.map((meal) => (
                        <tr key={meal._id} className="hover:bg-gray-50">
                            <td className="p-3 border border-gray-300 text-center">{meal.title}</td>
                            <td className="p-3 border border-gray-300 flex items-center gap-1 justify-center text-green-700">
                                <FaThumbsUp className="text-[#034f1c]" /> {meal.like}
                            </td>
                            <td className="p-3 border border-gray-300 flex items-center justify-center gap-1 text-yellow-600">
                                <FaStar className="text-[#034f1c]" /> {meal.rating}
                            </td>
                            <td className="p-3 border border-gray-300 text-gray-700 text-center font-semibold">{meal.email}</td>
                            <td className="p-3 border border-gray-300 flex gap-3 justify-center">
                                <button
                                    onClick={() => onDelete(meal._id)}
                                    className="text-red-600 cursor-pointer hover:text-white hover:bg-red-600 p-2 rounded transition"
                                    title="Delete"
                                >
                                    <FaTrash />
                                </button>
                                <Link to={`/meal/${meal._id}`}>
                                    <button
                                        className="text-[#034f1c] cursor-pointer hover:text-white hover:bg-[#034f1c] p-2 rounded transition"
                                        title="View"
                                    >
                                        <FaEye />
                                    </button>
                                </Link>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default MealsTable;
