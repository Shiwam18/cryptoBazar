"use server"

import axios from "axios";

export async function getSpotMarketPairs(exchangeId:string, page_no?:number|undefined) {
    try {
        const api_url = `https://api.coingecko.com/api/v3/exchanges/${exchangeId}/tickers`;
        const apiKey = process.env.X_CG_PRO_API_KEY!

        const response = await axios.get(api_url, {
            params: {
                include_exchange_logo: true,
                page: page_no ? page_no : 1,
                depth: true,
            },
            headers: {
                'x-cg-demo-api-key': apiKey,
            },
        })
        
        return { status: 200, response: response?.data?.tickers }
        
    } catch (error) {
        console.log(error, "The error in the getSpotMarketPairs function")
        return { status: 500, response: [] }
    }
}