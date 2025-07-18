import React, { useEffect, useState } from 'react';
import { AllContext } from './CreateContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithEmailAndPassword, signInWithPopup, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase.config';
import toast from 'react-hot-toast';
import { FaCrown, FaGem, FaStar } from 'react-icons/fa';
import { addUserToDB } from '../utils/addUser';

const ContextProvider = ({ children }) => {

    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (user) => {
            setIsLoading(true);
            setUser(user);
            setIsLoading(false);
        })

        return () => unsubscribe();
    }, [])

    const handleSignUp = async data => {
        try {
            await createUserWithEmailAndPassword(auth, data.email, data.password)
            await updateProfile(auth.currentUser, {
                displayName: data.name,
                photoURL: data.photoURL
            })
            toast.success("Success!", {
                duration: 3000,
                style: {
                    background: '#333',
                    color: '#fff',
                },
            });
        }
        catch (err) {
            toast(err)
            console.log(err)
        }
    }

    const googleSignUp = () => {
        const provider = new GoogleAuthProvider();

        signInWithPopup(auth, provider)
        .then(() => {
            toast.success("Success!", {
                duration: 3000,
                style: {
                    background: '#333',
                    color: '#fff',
                },
            });

            addUserToDB({
                username: auth.currentUser.displayName,
                email: auth.currentUser.email,
                photoURL: auth.currentUser.photoURL,
                badge: "none",
                role: "user"
            })
        })
        .catch((error) => {
            toast.error("Error occured!")
            console.log(error)
        })
    }

    const handleLogIn = (email, password) => {
        return signInWithEmailAndPassword(auth, email, password)
    }

    const packages = [
            {
                title: "Silver",
                price: "$9.99/mo",
                features: ["Access to basic meals", "Email support", "1 user only"],
                icon: <FaStar size={70} className="text-gray-400 text-4xl" />,
                bg: "bg-white",
                border: "border-gray-400",
                color: "#99a1af"
            },
            {
                title: "Platinum",
                price: "$29.99/mo",
                features: ["All Gold features", "Personal meal planner", "Unlimited users"],
                icon: <FaGem size={70} className="text-purple-500 text-4xl" />,
                bg: "bg-purple-50",
                border: "border-purple-400",
                color: "#ad46ff"
            },
            {
                title: "Gold",
                price: "$19.99/mo",
                features: ["All Silver features", "Priority support", "Up to 3 users"],
                icon: <FaCrown size={70} className="text-yellow-500 text-4xl" />,
                bg: "bg-yellow-50",
                border: "border-yellow-400",
                color: "#f0b100"
            },
    
        ];

    const obj = {
        user,
        isLoading,
        handleSignUp,
        googleSignUp,
        packages,
        handleLogIn
    }

    return (
        <AllContext value={obj}>
            {children}
        </AllContext>
    );
};

export default ContextProvider;