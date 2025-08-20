import React from 'react';
import { Fade } from 'react-awesome-reveal';
import { FaCrown, FaGem, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const PremiumCards = () => {
    const packages = [
        {
            title: "Silver",
            price: "$9.99/mo",
            features: ["Access to basic meals", "Email support", "1 user only"],
            icon: <FaStar className="text-gray-400 text-4xl" />,
            bg: "bg-white",
            border: "border-gray-400",
            color: "#99a1af"
        },
        {
            title: "Platinum",
            price: "$29.99/mo",
            features: ["All Gold features", "Personal meal planner", "Unlimited users"],
            icon: <FaGem className="text-purple-500 text-4xl" />,
            bg: "bg-purple-50",
            border: "border-purple-400",
            color: "#ad46ff"
        },
        {
            title: "Gold",
            price: "$19.99/mo",
            features: ["All Silver features", "Priority support", "Up to 3 users"],
            icon: <FaCrown className="text-yellow-500 text-4xl" />,
            bg: "bg-yellow-50",
            border: "border-yellow-400",
            color: "#f0b100"
        },

    ];

    return (
        <Fade triggerOnce delay={50}>
            <div className="max-w-[1150px] mx-auto mt-[320px] max-sm:mt-[450px] mb-32 px-6">
                <h2 className="text-4xl font-bold text-center text-[#034f1c] mb-12">Upgrade to Premium</h2>
                <div className="grid md:grid-cols-3 gap-15">
                    {packages.map((pkg) => (

                        <div key={pkg.title} className={`rounded-2xl shadow-xl border-3 ${pkg.border} ${pkg.bg} p-8 flex flex-col items-center`}>
                            {pkg.icon}
                            <h3 className="text-2xl font-bold text-[#034f1c] mt-4">{pkg.title}</h3>
                            <p className="text-xl font-semibold text-gray-700 mt-2">{pkg.price}</p>
                            <ul className="mt-4 text-gray-600 space-y-2 text-sm text-center">
                                {pkg.features.map((feature, idx) => (
                                    <li key={idx} className='text-lg'>✓ {feature}</li>
                                ))}
                            </ul>
                            <Link to={`/checkout/${pkg.title.toLowerCase()}`}>
                                <button onMouseEnter={(e) => {
                                    e.target.style.backgroundColor = "white";
                                    e.target.style.color = pkg.color;
                                    e.target.style.border = `1px solid ${pkg.color}`
                                }}
                                    onMouseOut={(e) => {
                                        e.target.style.backgroundColor = pkg.color;
                                        e.target.style.color = "white";
                                        e.target.style.border = `1px solid ${pkg.color}`
                                    }} style={{ backgroundColor: pkg.color, border: `1px solid ${pkg.color}`, color: "white" }} className={`mt-6 px-6 py-2 rounded-lg cursor-pointer transition-all`}>
                                    Choose {pkg.title}
                                </button></Link>
                        </div>
                    ))}
                </div>
            </div>
        </Fade>
    );
};

export default PremiumCards;
