import React, { useState } from 'react';
import { FaUser, FaUtensils, FaStar, FaMoneyBill, FaUserShield, FaUsers, FaPlus, FaList, FaConciergeBell, FaClock } from 'react-icons/fa';
import { Link, Outlet } from 'react-router';
import { MdHome } from "react-icons/md";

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

// const componentsMap = {
//     'My Profile': <MyProfile />,
//     'Requested Meals': <RequestedMeal />,
//     'My Reviews': <MyReviews />,
//     'Payment History': <PaymentHistory />,
//     'Admin Profile': <AdminProfile />,
//     'Manage Users': <ManageUsers />,
//     'Add Meal': <AddMeal />,
//     'All Reviews': <AllReviews />,
//     'All Meals': <AllMeals />,
//     'Serve Meals': <ServeMeals />,
//     'Upcoming Meals': <UpcomingMeals />,
// };

const menuItems = [
    { label: 'My Profile', icon: <FaUser /> },
    { label: 'Requested Meals', icon: <FaUtensils /> },
    { label: 'My Reviews', icon: <FaStar /> },
    { label: 'Payment History', icon: <FaMoneyBill /> },
    { label: 'Admin Profile', icon: <FaUserShield /> },
    { label: 'Manage Users', icon: <FaUsers /> },
    { label: 'Add Meal', icon: <FaPlus /> },
    { label: 'All Reviews', icon: <FaStar /> },
    { label: 'All Meals', icon: <FaList /> },
    { label: 'Serve Meals', icon: <FaConciergeBell /> },
    { label: 'Upcoming Meals', icon: <FaClock /> },
];

const Dashboard = () => {
    const [selected, setSelected] = useState('My Profile');

    return (
        <div className="flex h-screen">
            {/* Sidebar */}
            <div className="w-64 bg-[#034f1c] text-white p-4 space-y-2">
                <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
                {menuItems.map(({ label, icon }) => (
                    <Link
                        to={`/dashboard/${label.replaceAll(" ", "").toLowerCase()}`}
                        key={label}
                        onClick={() => setSelected(label)}
                        className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === label ? 'bg-white text-[#034f1c]' : ''
                            }`}
                    >
                        {icon}
                        <span className="text-lg">{label}</span>
                    </Link>
                ))}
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
