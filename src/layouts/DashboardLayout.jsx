import React, { useContext, useEffect, useState } from 'react';
import { FaUser, FaUtensils, FaStar, FaMoneyBill, FaUserShield, FaUsers, FaPlus, FaList, FaConciergeBell, FaClock } from 'react-icons/fa';
import { Link, Outlet } from 'react-router';
import { MdHome } from "react-icons/md";
import { AllContext } from '../context/CreateContext';
import Loading from '../components/shared components/Loading';
import { axiosInstance } from '../axios/axios';

// Dummy components for demonstration
const MyProfile = () => <h2 className="text-2xl">My Profile</h2>;
const RequestedMeal = () => <h2 className="text-2xl">Requested Meal</h2>;
const MyReviews = () => <h2 className="text-2xl">My Reviews</h2>;
const PaymentHistory = () => <h2 className="text-2xl">Payment History</h2>;
const AdminProfile = () => <h2 className="text-2xl">Admin Profile</h2>;
const ManageUsers = () => <h2 className="text-2xl">Manage Users</h2>;
const AddMeal = () => <h2 className="text-2xl">Add Meal</h2>;
const AllReviews = () => <h2 className="text-2xl">All Reviews</h2>;
const AllMeals = () => <h2 className="text-2xl">All Meals</h2>;
const ServeMeals = () => <h2 className="text-2xl">Serve Meals</h2>;
const UpcomingMeals = () => <h2 className="text-2xl">Upcoming Meals</h2>;


const Dashboard = () => {
    const [selected, setSelected] = useState('My Profile');
    const {user, isLoading} = useContext(AllContext);
    const [profile, setProfile] = useState({});

        useEffect(() => {
            const fetchMeal = async () => {
                const {data:profile} = await axiosInstance.get(`/getUser?email=${user?.email}`)
                setProfile(profile)
            };
            fetchMeal();
        }, [user]);

    if(isLoading) return <Loading></Loading>

    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            <div className="w-64 bg-[#034f1c] text-white p-4 space-y-2">
                <h1 className="text-2xl font-bold mb-6">Dashboard</h1>

                    {
                        profile?.role === "user" &&
                        <>
                        <Link
                            to={`/dashboard`}
                            onClick={() => setSelected("profile")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "profile" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaUser></FaUser>
                            <span className="text-lg">Profile</span>
                        </Link>
                        <Link
                            to={`/dashboard/requestedmeals`}
                            onClick={() => setSelected("Requested Meals")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "Requested Meals" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaUtensils></FaUtensils>
                            <span className="text-lg">Requested Meals</span>
                        </Link>
                        <Link
                            to={`/dashboard/myreviews`}
                            onClick={() => setSelected("My Reviews")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "My Reviews" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaStar></FaStar>
                            <span className="text-lg">My Reviews</span>
                        </Link>
                        <Link
                            to={`/dashboard/paymenthistory`}
                            onClick={() => setSelected("Payment History")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "Payment History" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaMoneyBill></FaMoneyBill>
                            <span className="text-lg">Payment History</span>
                        </Link>
                        </>
                    }
                    {
                        profile?.role === "admin" &&
                        <>
                        <Link
                            to={`/dashboard/adminprofile`}
                            onClick={() => setSelected("Admin Profile")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "Admin Profile" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaUserShield></FaUserShield>
                            <span className="text-lg">Admin Profile</span>
                        </Link>
                        <Link
                            to={`/dashboard/manageusers`}
                            onClick={() => setSelected("Manage Users")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "Manage Users" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaUsers></FaUsers>
                            <span className="text-lg">Manage Users</span>
                        </Link>
                        <Link
                            to={`/dashboard/addmeal`}
                            onClick={() => setSelected("Add Meal")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "Add Meal" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaPlus></FaPlus>
                            <span className="text-lg">Add Meal</span>
                        </Link>
                        <Link
                            to={`/dashboard/allreviews`}
                            onClick={() => setSelected("All Reviews")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "All Reviews" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaStar></FaStar>
                            <span className="text-lg">All Reviews</span>
                        </Link>
                        <Link
                            to={`/dashboard/allmeals`}
                            onClick={() => setSelected("All Meals")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "All Meals" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaList></FaList>
                            <span className="text-lg">All Meals</span>
                        </Link>
                        <Link
                            to={`/dashboard/servemeals`}
                            onClick={() => setSelected("Serve Meals")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "Serve Meals" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaConciergeBell></FaConciergeBell>
                            <span className="text-lg">Serve Meals</span>
                        </Link>
                        <Link
                            to={`/dashboard/upcomingmeals`}
                            onClick={() => setSelected("Upcoming Meals")}
                            className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === "Upcoming Meals" ? 'bg-white text-[#034f1c]' : ''
                                }`}
                        >
                            <FaClock></FaClock>
                            <span className="text-lg">Upcoming Meals</span>
                        </Link>
                        </>
                    }

                <Link to={"/"} className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition`}><MdHome size={21} /><span className='text-lg'>Home</span></Link>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
                
                <Outlet></Outlet>
            </div>
        </div>
    );
};

export default Dashboard;
