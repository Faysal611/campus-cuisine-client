import axios from "axios"

export const upload = async (image) => {
    return await axios.post(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_imgbb_key}`, image)
}