import React, { useContext, useEffect, useState } from "react";
import {
    FaUser,
    FaUtensils,
    FaStar,
    FaMoneyBill,
    FaUserShield,
    FaUsers,
    FaPlus,
    FaList,
    FaConciergeBell,
    FaClock,
    FaBars,
    FaTimes,
} from "react-icons/fa";
import { Link, Outlet } from "react-router";
import { MdHome } from "react-icons/md";
import { AllContext } from "../context/CreateContext";
import Loading from "../components/shared components/Loading";
import { axiosInstance } from "../axios/axios";

const Dashboard = () => {
    const [selected, setSelected] = useState("My Profile");
    const { user, isLoading } = useContext(AllContext);
    const [profile, setProfile] = useState({});
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const fetchProfile = async () => {
            if (user?.email) {
                const { data: profile } = await axiosInstance.get(
                    `/getUser?email=${user.email}`
                );
                setProfile(profile);
            }
        };
        fetchProfile();
    }, [user]);

    if (isLoading) return <Loading />;

    // Menu items based on role
    const userLinks = [
        { to: "/dashboard", label: "Profile", icon: <FaUser /> },
        { to: "/dashboard/requestedmeals", label: "Requested Meals", icon: <FaUtensils /> },
        { to: "/dashboard/myreviews", label: "My Reviews", icon: <FaStar /> },
        { to: "/dashboard/paymenthistory", label: "Payment History", icon: <FaMoneyBill /> },
    ];

    const adminLinks = [
        { to: "/dashboard/adminprofile", label: "Admin Profile", icon: <FaUserShield /> },
        { to: "/dashboard/manageusers", label: "Manage Users", icon: <FaUsers /> },
        { to: "/dashboard/addmeal", label: "Add Meal", icon: <FaPlus /> },
        { to: "/dashboard/allreviews", label: "All Reviews", icon: <FaStar /> },
        { to: "/dashboard/allmeals", label: "All Meals", icon: <FaList /> },
        { to: "/dashboard/servemeals", label: "Serve Meals", icon: <FaConciergeBell /> },
        { to: "/dashboard/upcomingmeals", label: "Upcoming Meals", icon: <FaClock /> },
    ];

    const links = profile?.role === "admin" ? adminLinks : userLinks;

    return (
        <div className="flex h-screen overflow-hidden">
            {/* Mobile Sidebar Toggle */}
            <div className="md:hidden fixed top-4 right-4 z-50">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 bg-[#034f1c] text-white rounded-md"
                >
                    {isOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
                </button>
            </div>

            {/* Sidebar */}
            <div
                className={`fixed md:relative top-0 left-0 h-full w-64 bg-[#034f1c] text-white p-4 space-y-2 transform transition-transform duration-300 z-40
        ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
            >
                <h1 className="text-2xl font-bold mb-6">Dashboard</h1>
                {links.map((link) => (
                    <Link
                        key={link.to}
                        to={link.to}
                        onClick={() => {
                            setSelected(link.label);
                            setIsOpen(false); // close on mobile
                        }}
                        className={`flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition ${selected === link.label ? "bg-white text-[#034f1c]" : ""
                            }`}
                    >
                        {link.icon}
                        <span className="text-lg">{link.label}</span>
                    </Link>
                ))}

                <Link
                    to={"/"}
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-left hover:bg-white hover:text-[#034f1c] transition"
                >
                    <MdHome size={21} />
                    <span className="text-lg">Home</span>
                </Link>
            </div>

            {/* Main Content */}
            <div className="flex-1 p-6 overflow-y-auto bg-gray-50">
                <Outlet />
            </div>
        </div>
    );
};

export default Dashboard;
