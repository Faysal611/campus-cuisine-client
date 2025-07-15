import { axiosInstance } from "../axios/axios"

export const calculateRating = async ({mealId}) => {
    const {data} = await axiosInstance(`/reviews/${mealId}`)

    let sum = 0;

    data.forEach(element => {
        sum += element.star
    });

    return (sum/data.length*1.0)
}