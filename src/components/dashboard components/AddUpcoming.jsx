import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { upload } from '../../utils/upload';
import { AllContext } from '../../context/CreateContext';
import Loading from "../shared components/Loading";
import { axiosInstance } from '../../axios/axios';
import toast from 'react-hot-toast';

const AddUpcoming = ({ handleClose }) => {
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

        const { data } = await axiosInstance.post("/addupcoming", mealData);
        if (data.acknowledged) {
            toast.success("Upcoming Meal added!");
        } else {
            toast.error("Error occurred");
        }
        handleClose();
    };

    if (loading) return <Loading />;

    return (
        <div className="px-4">
            <h1 className="text-3xl md:text-4xl text-[#034f1c] font-bold text-center md:text-left">
                Add Meal
            </h1>
            <form
                onSubmit={handleSubmit(handleFormSubmit)}
                className="mt-5 space-y-6 w-full"
            >
                {/* Responsive Flex (Column on mobile, Row on md+) */}
                <div className="flex flex-col md:flex-row gap-8 md:gap-20">

                    {/* Left Side */}
                    <div className="flex flex-col flex-1 space-y-4">
                        <div>
                            <label className="block mb-1 text-gray-600">Title</label>
                            <input
                                {...register("title")}
                                required
                                name="title"
                                type="text"
                                placeholder="Meal name"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Category</label>
                            <select
                                defaultValue={""}
                                {...register("category")}
                                name="category"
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
                                name="ingredients"
                                rows={4}
                                placeholder="separate ingredients by a SINGLE COMMA"
                                className="w-full px-4 py-2 resize-none border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            ></textarea>
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Description</label>
                            <textarea
                                {...register("description")}
                                name="description"
                                rows={5}
                                placeholder="Add description"
                                className="w-full px-4 py-2 resize-none border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            ></textarea>
                        </div>
                    </div>

                    {/* Right Side */}
                    <div className="flex-1 space-y-4">
                        <div className="w-full">
                            <p className="block mb-1 text-gray-600">Add Meal Image</p>
                            <label htmlFor="mealImg" className="block mb-1 text-gray-600">
                                <div className="w-full md:w-[64%] aspect-square border flex flex-col items-center justify-center cursor-pointer rounded-xl overflow-hidden">
                                    {!mealImageUrl ? (
                                        <>
                                            <span className="text-2xl font-bold">+</span>
                                            <p className="text-sm">Attach Image</p>
                                        </>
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
                                name="mealImage"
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
                                name="price"
                                type="number"
                                placeholder="In Dollar currency"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Post Date</label>
                            <input
                                required
                                {...register("date")}
                                name="date"
                                type="date"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                    </div>
                </div>

                <button
                    type="submit"
                    className="bg-[#034f1c] text-white text-lg md:text-xl cursor-pointer px-5 py-2 rounded-xl w-full md:w-auto"
                >
                    Submit
                </button>
            </form>
        </div>
    );
};

export default AddUpcoming;
