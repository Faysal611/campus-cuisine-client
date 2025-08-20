import React, { useContext, useEffect } from 'react';
import { useParams } from 'react-router';
import { AllContext } from '../../context/CreateContext';
import { FaCrown, FaGem, FaStar } from 'react-icons/fa';
import { loadStripe } from '@stripe/stripe-js';
import CheckoutForm from './CheckoutForm';
import { Elements } from '@stripe/react-stripe-js';

const stripePromise = loadStripe(`${import.meta.env.VITE_pk_stripe}`)

const CheckOutPage = () => {
    const {tier} = useParams();
    const {packages} = useContext(AllContext);
    const pkg = packages.find(data => data.title.toLowerCase() === tier)

        useEffect(() => {
            window.scroll({
                top: 0,
                behavior: "smooth"
            })
        }, [])

    return (
        <div>
            <div key={pkg.title} className={`mx-auto max-sm:w-11/12 my-18 w-1/3 rounded-2xl shadow-xl border-3 ${pkg.border} ${pkg.bg} p-8 flex flex-col items-center`}>
                {pkg.icon}
                <h3 style={{color: `${pkg.color}`}} className="text-5xl font-bold mt-4">{pkg.title}</h3>
                <p className="text-2xl font-semibold text-gray-700 mt-2">{pkg.price}</p>
                <ul className="mt-4 text-gray-600 space-y-2 text-sm text-center">
                    {pkg.features.map((feature, idx) => (
                        <li key={idx} className='text-xl'>✓ {feature}</li>
                    ))}
                </ul>
                <Elements stripe={stripePromise}>
                    <CheckoutForm pkgTitle={pkg.title} amount={parseFloat(pkg.price.slice(1).split("/")[0])} color={pkg.color}></CheckoutForm>
                </Elements>
            </div>

        </div>
    );
};

export default CheckOutPage;