import React from 'react';

const About = () => {
    return (
        <div className="w-full px-6 py-10 my-10 bg-gray-50">
            <div className="max-w-5xl mx-auto text-[#034f39]">
                <h1 className="text-4xl font-bold mb-6 text-center">About Campus Cuisine</h1>
                <p className="text-lg mb-4">
                    <strong>Campus Cuisine</strong> is a comprehensive Hostel Management System designed specifically for universities. Developed using the MERN stack (MongoDB, Express.js, React.js, Node.js), it allows seamless meal management and student engagement through modern technology.
                </p>
                <p className="text-lg mb-4">
                    The platform empowers students to:
                    <ul className="list-disc ml-6 mt-2">
                        <li>Log in securely</li>
                        <li>View daily meal menus</li>
                        <li>Give honest food reviews</li>
                    </ul>
                </p>
                <p className="text-lg mb-4">
                    Meanwhile, hostel administrators can:
                    <ul className="list-disc ml-6 mt-2">
                        <li>Add, update, or delete meals</li>
                        <li>Moderate student reviews</li>
                        <li>Manage registered students</li>
                    </ul>
                </p>
                <p className="text-lg">
                    By streamlining hostel food operations and creating a transparent review system, Campus Cuisine enhances the student experience and brings efficiency to university hostel management.
                </p>
            </div>
        </div>
    );
};

export default About;
