// hooks/useAxiosSecure.js
import { useEffect, useState } from "react";
import { getAuth } from "firebase/auth";
import axios from "axios";


const auth = getAuth();

const useAxiosSecure = () => {
    const [axiosSecure, setAxiosSecure] = useState(null);

    useEffect(() => {
        const setUpAxios = async () => {
            const user = auth.currentUser;

            if (user) {
                const token = await user.getIdToken();

                const instance = axios.create({
                    baseURL: "http://localhost:3000",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                setAxiosSecure(instance);
            }
        };

        setUpAxios();
    }, []);

    return axiosSecure;
};

export default useAxiosSecure;
