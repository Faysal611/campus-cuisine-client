import React, { useContext, useState } from 'react';
import { useForm } from 'react-hook-form';
import { upload } from '../../utils/upload';
import { AllContext } from '../../context/CreateContext';
import Loading from "../shared components/Loading";
import { axiosInstance } from '../../axios/axios';
import toast from 'react-hot-toast';

const AddMeal = () => {
    const {register, handleSubmit} = useForm();
    const [mealImageUrl, setMealImageUrl] = useState("");
    const {user, loading} = useContext(AllContext)

    const handleImage = async e => {
        const imageFile = e.target.files[0]
        const formData = new FormData()
        formData.append("image", imageFile)
        const {data} = await upload(formData)
        setMealImageUrl(data.data.url)
    }

    const handleFormSubmit = async mealData => {
        mealData.imageUrl = mealImageUrl
        mealData.ingredients = mealData.ingredients.split(",")
        mealData.email = user.email
        mealData.name = user.displayname
        mealData.like = 0;
        mealData.rating = 0.0;
        mealData.likedUsers = [];

        const {data} = await axiosInstance.post("/addMeal", mealData)
        if(data.acknowledged) {
            toast.success("Meal added!")
        } else {
            toast.error("error occured")
        }
    }

    if(loading) return <Loading></Loading>

    return (
        <div>
            <h1 className='text-4xl text-[#034f1c] font-bold'>Add Meal</h1>
            <form onSubmit={handleSubmit(handleFormSubmit)} className='mt-5 space-y-4 w-full'>
                <div className='flex gap-20'>
                    <div className='flex flex-col flex-grow-2 space-y-4'>
                        <div>
                            <label className="block mb-1 text-gray-600">Title</label>
                            <input
                                {...register("title")}
                                required
                                name='title'
                                type="text"
                                placeholder="Your Name"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-gray-600">Category</label>
                            <select defaultValue={""} {...register("category")} name='category' className='w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500'>
                                <option value="" disabled>--select category--</option>
                                <option value="breakfast" >Breakfast</option>
                                <option value="lunch" >Lunch</option>
                                <option value="dinner" >Dinner</option>
                            </select>
                        </div>
                        <div>
                            <label className="block mb-1 text-gray-600">Ingredients</label>
                            <textarea {...register("ingredients")} name="ingredients" id="" rows={4} placeholder='separate ingredients by A SIGNLE COMMA' className="w-full px-4 py-2 resize-none border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
                        </div>
                        <div>
                            <label className="block mb-1 text-gray-600">Description</label>
                            <textarea {...register("description")} name="description" rows={5} placeholder='Add description' className="w-full px-4 py-2 resize-none border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"></textarea>
                        </div>
                    </div>

                    <div className='flex-grow space-y-4'>
                        <div className='w-full'>
                            <p className='block mb-1 text-gray-600'>Add Meal Image</p>
                            
                                <label htmlFor='mealImg' className={`block mb-1 text-gray-600`}>
                                    <div className='w-[64%] aspect-square border flex items-center justify-center cursor-pointer rounded-xl'>{
                                        !mealImageUrl ? 
                                        <>
                                                <span className='text-2xl font-bold mr-2'>+</span> <p>Attach Image</p>
                                        </> :
                                        <>
                                            <img src={mealImageUrl} className='w-[245px]' alt="" />
                                        </>
                                        }</div>
                                </label>
                            <input
                                onChange={handleImage}
                                required
                                name='mealImage'
                                type="file"
                                accept="image/*"
                                id='mealImg'
                                className="hidden"
                            />
                        </div>
                        <div className='flex flex-col flex-grow-2 space-y-4'>
                            <label className="block mb-1 text-gray-600">Price</label>
                            <input
                                {...register("price", {valueAsNumber: true})}
                                required
                                name='price'
                                type="number"
                                placeholder="In Dollar currency"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <div className='flex flex-col flex-grow-2 space-y-4'>
                            <label className="block mb-1 text-gray-600">Post Date</label>
                            <input
                                required
                                {...register("date")}
                                name='date'
                                value={new Date().toISOString().split("T")[0]}
                                type="date"
                                disabled
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                    </div>
                </div>
                <button type="submit" className=' bg-[#034f1c] text-white text-xl cursor-pointer px-5 py-2 rounded-xl'>Submit</button>
            </form>
        </div>
    );
};

export default AddMeal;