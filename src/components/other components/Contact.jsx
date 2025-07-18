import React from 'react';
import toast from 'react-hot-toast';

const ContactUs = () => {

    const handleSubmit = (e) => {
        e.preventDefault();
        toast.error("Functionality haven't been added!", {
            style: {
                border: "1px solid gray"
            }
        })
    }

    return (
        <div className="w-full px-6 my-10 py-10 bg-white">
            <h1 className="text-4xl font-bold text-[#034f39] mb-6 text-center">Contact Us</h1>
            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Your Name"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-[#034f39]"
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-[#034f39]"
                    />
                    <textarea
                        placeholder="Your Message"
                        className="w-full border border-gray-300 rounded-lg p-3 h-40 focus:outline-[#034f39]"
                    ></textarea>
                    <button
                        type="submit"
                        className="bg-[#034f39] text-white px-6 py-3 rounded-lg w-full hover:bg-[#046e4f] transition"
                    >
                        Send Message
                    </button>
                </form>
                <div className="text-[#034f39] space-y-4">
                    <h2 className="text-2xl font-semibold">Campus Cuisine</h2>
                    <p>
                        Campus Cuisine is a smart hostel management system that enhances the student dining experience.
                    </p>
                    <p>
                        📧 Email: support@campuscuisine.edu
                    </p>
                    <p>
                        📍 Address: BRAC University Campus, Dhaka, Bangladesh
                    </p>
                    <p>
                        ☎️ Phone: +880-1234-567890
                    </p>
                </div>
            </div>
        </div>
    );
};

export default ContactUs;
