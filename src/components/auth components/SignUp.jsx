import React, { useContext, useState } from 'react';
import { FcGoogle } from 'react-icons/fc';
import { upload } from '../../utils/upload';
import { AllContext } from '../../context/CreateContext';
import { addUserToDB } from '../../utils/addUser';
import { Link } from 'react-router';

const Signup = () => {
    const [imageName, setImageName] = useState(null);
    const [imageUrl, setImageUrl] = useState("");
    const { handleSignUp, googleSignUp } = useContext(AllContext);

    const handleSubmit = e => {
        e.preventDefault()
        const formObj = new FormData(e.target);
        const formData = Object.fromEntries(formObj.entries())
        formData.photoURL = imageUrl;
        handleSignUp(formData)

        addUserToDB({
            username: formData.name,
            email: formData.email,
            photoURL: formData.photoURL,
            badge: "none",
            role: "user"
        })
    }

    const handleImageFile = async (e) => {
        setImageName(e.target.files[0].name)
        const formObj = new FormData();
        formObj.append("image", e.target.files[0])
        const {data} = await upload(formObj)
        setImageUrl(data.data.url)
    }

    const handleGoogle = () => {
        googleSignUp()
    }

    return (
        <div className=" my-[50px] flex items-center justify-center p-4">
            <div className="flex items-center gap-25 max-w-5xl md:flex-row bg-white shadow-lg rounded-lg overflow-hidden w-full">

                {/* Left Image */}
                <div className='max-sm:hidden'>
                    <img
                        src="./join-us.jpg"
                        alt="Signup"
                        
                    />
                </div>

                {/* Right Form */}
                <div className="md:w-1/2 w-full p-8 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800">Create Account</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block mb-1 text-gray-600">Name</label>
                            <input
                                name='name'
                                type="text"
                                placeholder="Your Name"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label htmlFor='imageUpload' className="block mb-1 text-green-500 border border-black w-max px-3 py-1 rounded-xl cursor-pointer">{imageName ? imageName.slice(0, 30) + "......" : "Upload Profile Avater"}</label>
                            <input
                                onChange={handleImageFile}
                                id='imageUpload'
                                accept="image/*"
                                name='photoURL'
                                type="file"
                                className="w-max hidden border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>

                        <div>
                            <label className="block mb-1 text-gray-600">Email</label>
                            <input
                                name='email'
                                type="email"
                                placeholder="you@example.com"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <div>
                            <label className="block mb-1 text-gray-600">Password</label>
                            <input
                                name='password'
                                type="password"
                                placeholder="••••••••"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition duration-200"
                        >
                            Sign Up
                        </button>
                    </form>
                    <p>Already Have An Account? <Link to={"/login"} className='text-green-600 font-semibold underline'> Log In</Link></p>

                    <div className="flex items-center gap-2">
                        <div className="flex-grow h-px bg-gray-300" />
                        <span className="text-gray-400 text-sm">or</span>
                        <div className="flex-grow h-px bg-gray-300" />
                    </div>

                    <button onClick={handleGoogle} className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100 transition duration-200">
                        <FcGoogle className="text-xl" />
                        Sign in with Google
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Signup;
