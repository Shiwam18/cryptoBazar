"use server"
import axios from "axios"
export default async function getCategoriesMarketData() {
    try {
        const apiKey = process.env.X_CG_PRO_API_KEY!
        const apiUrl = `https://api.coingecko.com/api/v3/coins/categories`

        const response = await axios.get(apiUrl,{
            headers:{
                'x-cg-demo-api-key': apiKey
            }
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the getCategoriesMarketData function")
        return {status:500, response:[]}
    }
}