"use server"
import axios from "axios"
import { headers } from "next/headers"

export default async function trendingCoins(){
    const apiKey = process.env.X_CG_PRO_API_KEY
    try {
        const apiUrl = `https://api.coingecko.com/api/v3/search/trending`
        const respose = await axios.get(apiUrl, {
            headers:{
                accept: 'application/json', 
                'x-cg-demo-api-key': apiKey
            }
        })

        
        return {status:200, response:respose?.data?.coins}
    } catch (error) {
        console.log(error,"The error in trendingCoins")
        return {status:500, response:`error in fetching trending coins from coingecko in trendingCoins fns`}
    }
}