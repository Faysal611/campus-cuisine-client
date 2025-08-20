import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { upload } from '../../utils/upload';
import { AllContext } from '../../context/CreateContext';
import Loading from "../shared components/Loading";
import { axiosInstance } from '../../axios/axios';
import toast from 'react-hot-toast';

const AddMeal = () => {
    const { register, handleSubmit } = useForm();
    const [mealImageUrl, setMealImageUrl] = useState("");
    const { user, loading } = useContext(AllContext);

    const handleImage = async e => {
        const imageFile = e.target.files[0];
        const formData = new FormData();
        formData.append("image", imageFile);
        const { data } = await upload(formData);
        setMealImageUrl(data.data.url);
    };

    const handleFormSubmit = async mealData => {
        mealData.imageUrl = mealImageUrl;
        mealData.ingredients = mealData.ingredients.split(",");
        mealData.email = user.email;
        mealData.name = user.displayname;
        mealData.like = 0;
        mealData.rating = 0.0;
        mealData.likedUsers = [];

        const { data } = await axiosInstance.post("/addMeal", mealData);
        if (data.acknowledged) {
            toast.success("Meal added!");
        } else {
            toast.error("Error occurred");
        }
    };

    if (loading) return <Loading />;

    return (
        <div className="px-4 md:px-8">
            <h1 className="text-3xl md:text-4xl text-[#034f1c] font-bold">Add Meal</h1>

            <form
                onSubmit={handleSubmit(handleFormSubmit)}
                className="mt-6 space-y-6 w-full"
            >
                {/* Responsive container */}
                <div className="flex flex-col lg:flex-row gap-10">

                    {/* Left column */}
                    <div className="flex-1 space-y-4">
                        <div>
                            <label className="block mb-1 text-gray-600">Title</label>
                            <input
                                {...register("title")}
                                required
                                type="text"
                                placeholder="Meal name"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Category</label>
                            <select
                                defaultValue=""
                                {...register("category")}
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            >
                                <option value="" disabled>
                                    --select category--
                                </option>
                                <option value="breakfast">Breakfast</option>
                                <option value="lunch">Lunch</option>
                                <option value="dinner">Dinner</option>
                            </select>
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Ingredients</label>
                            <textarea
                                {...register("ingredients")}
                                rows={4}
                                placeholder="Separate ingredients by a single comma"
                                className="w-full px-4 py-2 resize-none border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Description</label>
                            <textarea
                                {...register("description")}
                                rows={5}
                                placeholder="Add description"
                                className="w-full px-4 py-2 resize-none border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                    </div>

                    {/* Right column */}
                    <div className="flex-1 space-y-6">
                        <div>
                            <p className="block mb-1 text-gray-600">Add Meal Image</p>
                            <label
                                htmlFor="mealImg"
                                className="cursor-pointer block w-full max-w-xs"
                            >
                                <div className="w-full aspect-square border flex items-center justify-center rounded-xl overflow-hidden">
                                    {!mealImageUrl ? (
                                        <div className="flex flex-col items-center text-gray-500">
                                            <span className="text-3xl font-bold">+</span>
                                            <p>Attach Image</p>
                                        </div>
                                    ) : (
                                        <img
                                            src={mealImageUrl}
                                            className="w-full h-full object-cover"
                                            alt="Meal"
                                        />
                                    )}
                                </div>
                            </label>
                            <input
                                onChange={handleImage}
                                required
                                type="file"
                                accept="image/*"
                                id="mealImg"
                                className="hidden"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Price</label>
                            <input
                                {...register("price", { valueAsNumber: true })}
                                required
                                type="number"
                                placeholder="In Dollar currency"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Post Date</label>
                            <input
                                {...register("date")}
                                value={new Date().toISOString().split("T")[0]}
                                type="date"
                                disabled
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 bg-gray-100"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="bg-[#034f1c] text-white text-lg md:text-xl cursor-pointer px-6 py-2 rounded-xl hover:bg-green-700 transition"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default AddMeal;
