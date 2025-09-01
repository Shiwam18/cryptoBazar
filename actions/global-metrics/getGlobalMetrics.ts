"use server"

import axios from "axios"

export const getGlobalMetrics = async()=>{
    const apiKey = process.env.CMC_API_KEY!
    const apiUrl = `https://pro-api.coinmarketcap.com/v1/global-metrics/quotes/latest`
    try {
        const response = await axios.get(apiUrl, {
            headers:{
                'X-CMC_PRO_API_KEY': apiKey
            }
        })
        // console.log(response.data, "The data")
        return {status:200, res:response.data}
    } catch (error) {
        console.log(error,"The error in the getFearGreedIndex function")
        return {status:500, res:"Internal server Error"}
    }
}