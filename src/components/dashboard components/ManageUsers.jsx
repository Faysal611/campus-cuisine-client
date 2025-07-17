import React, { useState } from 'react';
import { axiosInstance } from '../../axios/axios';
import { useQuery } from '@tanstack/react-query';
import Loading from '../shared components/Loading';
import { FaCrown, FaUserShield } from 'react-icons/fa';

const ManageUsers = () => {
    const [selected, setSelected] = useState("");
    const [userData, setUserData] = useState([]);

    const handleSearch = async e => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const filter = Object.fromEntries(formData.entries());
        const {data} = await axiosInstance.post("/getUser", filter)
        setUserData(data)
    }

    const {isLoading} = useQuery({
        queryKey: ['user'],
        queryFn: async () => {
            const { data } = await axiosInstance.post("/getUser", {text:"hi"})
            setUserData(data)
            return data;
        }   
    })

    const onMakeAdmin = (user) => {
        console.log(user)
    }

    if(isLoading) return <Loading></Loading>

    return (
        <div>
            <p className='text-4xl text-[#034f1c] font-bold mb-5'>Manage Users</p>
            <form onSubmit={handleSearch} className='flex gap-4 justify-end'>
                <select defaultValue={""} onChange={(e) => setSelected(e.target.value)} className='border border-gray-400 px-4 py-2 rounded-lg focus:outline-2 appearance-none focus:outline-[#034f1c]' name="type" id="">
                    <option value="" disabled>--Select search category--</option>
                    <option value="email">Email</option>
                    <option value="username">Username</option>
                </select>
                <input name='text' className='border border-gray-400 px-4 py-2 rounded-lg focus:outline-2 appearance-none focus:outline-[#034f1c]' type="text" placeholder={selected ? `Enter ${selected}` : ""} />
                <button type='submit' className='bg-[#034f1c] text-white font-semibold text-lg px-4 py-2 rounded-lg'>Search</button>
            </form>
            <div className="overflow-x-auto mt-6">
                <table className="min-w-full border border-gray-300">
                    <thead className="bg-[#034f1c] text-white">
                        <tr>
                            <th className="py-3 px-4 text-left border">User</th>
                            <th className="py-3 px-4 text-left border">Email</th>
                            <th className="py-3 px-4 text-left border">Subscription</th>
                            <th className="py-3 px-4 text-center border">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {userData.map((user, index) => (
                            
                            <tr key={index} className="border-b hover:bg-gray-100">
                                <td className="py-3 px-4 flex items-center gap-3">
                                    <img
                                        src={user.photoURL}
                                        alt={user.username}
                                        className="w-10 h-10 rounded-full border"
                                    />
                                    {user.username}
                                </td>
                                <td className="py-3 px-4">{user.email}</td>
                                <td className="py-3 px-4 font-semibold text-[#034f1c]">
                                    <span className="flex items-center gap-1">
                                        <FaCrown className="text-yellow-500" /> {user.badge}
                                    </span>
                                </td>
                                <td className="py-3 px-4 text-center">
                                    <div className='flex justify-center'>
                                        <button
                                            onClick={() => onMakeAdmin(user)}
                                            className="flex items-center gap-2 bg-[#034f1c] text-white px-4 py-1 rounded hover:bg-green-700 transition"
                                        >
                                            <FaUserShield /> Make Admin
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default ManageUsers;