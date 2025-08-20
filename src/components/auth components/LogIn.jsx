import React, { useContext, useEffect } from "react";
import { AllContext } from "../../context/CreateContext";
import { FcGoogle } from "react-icons/fc";
import toast from "react-hot-toast";
import { Link } from "react-router";

const LogIn = () => {
    const { googleSignUp, handleLogIn } = useContext(AllContext);

    // Google login handler
    const handleGoogle = () => {
        googleSignUp();
    };

    // Email/password login handler
    const handleSubmit = (e) => {
        e.preventDefault();
        const formObj = new FormData(e.target);
        const formData = Object.fromEntries(formObj.entries());

        handleLogIn(formData.email, formData.password).then(() => {
            toast.success("Log in successful!", {
                duration: 3000,
                style: { background: "#333", color: "#fff" },
            });
        });
    };

    // Scroll to top on mount
    useEffect(() => {
        window.scroll({ top: 0, behavior: "smooth" });
    }, []);

    return (
        <div className="my-[50px] flex items-center justify-center p-4">
            <div className="flex items-center gap-10 max-sm:gap-2 max-w-5xl md:flex-row bg-white shadow-lg rounded-lg overflow-hidden w-full">

                {/* Left Image */}
                <div className="hidden md:block md:w-1/2">
                    <img src="./join-us.jpg" alt="Login Illustration" className="w-full h-full object-cover" />
                </div>

                {/* Right Form */}
                <div className="md:w-1/2 w-full p-8 space-y-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Login to your account!
                    </h2>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {/* Email */}
                        <div>
                            <label className="block mb-1 text-gray-600">Email</label>
                            <input
                                name="email"
                                type="email"
                                placeholder="you@example.com"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                required
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label className="block mb-1 text-gray-600">Password</label>
                            <input
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                                required
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition duration-200"
                        >
                            Log in
                        </button>
                    </form>
                    <p>Don't Have An Account? <Link to={"/signUp"} className='text-green-600 font-semibold underline'> Sign Up!</Link></p>
                    {/* Divider */}
                    <div className="flex items-center gap-2">
                        <div className="flex-grow h-px bg-gray-300" />
                        <span className="text-gray-400 text-sm">or</span>
                        <div className="flex-grow h-px bg-gray-300" />
                    </div>

                    {/* Google Login */}
                    <button
                        onClick={handleGoogle}
                        className="w-full flex items-center justify-center gap-2 border py-2 rounded-lg hover:bg-gray-100 transition duration-200"
                    >
                        <FcGoogle className="text-xl" />
                        Sign in with Google
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LogIn;
