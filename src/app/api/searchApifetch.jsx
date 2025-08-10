import axios from "axios"
export async function SearchApiFetch(api){
    const res=await axios.get(api)
    return res.data
 }
