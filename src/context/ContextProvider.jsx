import React, { useEffect, useState } from 'react';
import { AllContext } from './CreateContext';
import { createUserWithEmailAndPassword, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, updateProfile } from 'firebase/auth';
import { auth } from '../../firebase.config';
import toast from 'react-hot-toast';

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
        })
        .catch((error) => {
            toast.error("Error occured!")
            console.log(error)
        })
    }

    const obj = {
        user,
        isLoading,
        handleSignUp,
        googleSignUp
    }

    return (
        <AllContext value={obj}>
            {children}
        </AllContext>
    );
};

export default ContextProvider;