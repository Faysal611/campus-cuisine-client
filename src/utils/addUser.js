import { axiosInstance } from "../axios/axios"

export const addUserToDB = async(user) => {
    await axiosInstance.post("/createUser", user)
}