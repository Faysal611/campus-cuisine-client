import React from 'react';
import toast from 'react-hot-toast';

const ContactUs = () => {

    const handleSubmit = (e) => {
        e.preventDefault();

        const email = e.target.email.value
        const subject = e.target.subject.value
        const body = e.target.message.value
        console.log(email, subject, body)

        const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        window.open(gmailLink)
    };

    return (
        <div className="w-full px-6 my-15 py-10 bg-white">
            <h1 className="text-4xl font-bold text-[#034f39] mb-10 text-center">Contact Us</h1>
            <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-15">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="email"
                        name='email'
                        placeholder="Your Email"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-[#034f39]"
                    />
                    <input
                        type="text"
                        name='subject'
                        placeholder="Enter Subject"
                        className="w-full border border-gray-300 rounded-lg p-3 focus:outline-[#034f39]"
                    />
                    <textarea
                        placeholder="Your Message"
                        name='message'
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
