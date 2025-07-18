import React, { useContext, useState } from 'react';
import "../../../src/stripe.css"
import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { axiosInstance } from '../../axios/axios';
import toast from 'react-hot-toast';
import { BeatLoader } from "react-spinners";
import { AllContext } from '../../context/CreateContext';
import Loading from '../shared components/Loading';

const CheckoutForm = ({ color, amount, pkgTitle }) => {
    const stripe = useStripe();
    const elements = useElements();
    const [errorText, setErrorText] = useState("");
    const [processing, setProcessing] = useState(false);
    const {user, isLoading} = useContext(AllContext)
    
    const handleSubmit = async (event) => {
        // Block native form submission.
        event.preventDefault();
        setProcessing(true)
        const card = elements.getElement(CardElement);

        if (!stripe || !elements) {
            // Stripe.js has not loaded yet. Make sure to disable
            // form submission until Stripe.js has loaded.
            return;
        }

        
        if (card == null) {
            return;
        }

        try {
            const { data } = await axiosInstance.post("/create-payment-intent", {
                amount
            })

            const { error, paymentIntent } = await stripe.confirmCardPayment(data.clientSecret, {
                payment_method: {
                    card: card
                }
            })

            if (error) {
                console.log(error)
                setErrorText(error.message)
                setProcessing(false)
            } else if (paymentIntent.status === "succeeded") {
                await axiosInstance.post("/paymentHistory", {email: user.email,pkgTitle})
                const {data} = await axiosInstance.patch(`/updateBadge?badge=${pkgTitle}&email=${user.email}`)
                console.log(data)
                setProcessing(false)
                setErrorText("")
                toast.success("Payment Successful!")
            }

        } catch (err) {
            toast.error(err.message)
            console.log(err)
            setProcessing(false)
        }
    };

    if(isLoading) return <Loading></Loading>

    return (
        <form className='w-full mt-4' onSubmit={handleSubmit}>
            <CardElement
                options={{
                    style: {
                        base: {
                            fontSize: '16px',
                            color: '#424770',
                            '::placeholder': {
                                color: '#aab7c4',
                            },
                        },
                        invalid: {
                            color: '#9e2146',
                        },
                    },
                }}
            />
            <button style={{backgroundColor: `${color}`}} className='w-full text-white py-2 rounded-xl' type="submit" disabled={!stripe}>
                {processing ? <BeatLoader /> : "Pay"}
            </button>
            {errorText && <p className='text-red-500 text-center mt-1'>{errorText}</p>}
        </form>
    );
};

export default CheckoutForm;