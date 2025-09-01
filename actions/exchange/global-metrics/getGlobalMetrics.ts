"use server"

import axios from "axios"

export default async function getGlobalMetricsUSD() {
    try {
        const apiKey = process.env.CMC_API_KEY
        const apiUrl = `https://pro-api.coinmarketcap.com/v1/global-metrics/quotes/latest`
        const response =  await axios.get(apiUrl, {
            headers:{
                'X-CMC_PRO_API_KEY':apiKey
            }
        })
        return {status:200, response: response?.data?.data?.quote}
    } catch (error) {
        console.log()
        return {status:500, response: `Internal server error in the api call of global metricsin fns globalMetrics`}
    }
    
}