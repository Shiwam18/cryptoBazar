"use server"

import { getToken } from "@/actions/getToken"
import axios from "axios"

export async function marketCoinsDetails(id:string) {
    console.log(id,"The id")
    try {
        const apiKey = process.env.X_CG_PRO_API_KEY!
        const apiUrl = `https://api.coingecko.com/api/v3/coins/${id}?tickers=false&market_data=true&community_data=true&developer_data=true&sparkline=true&dex_pair_format=contract_address`
        const response = await axios.get(apiUrl,{
            headers:{
                'x-cg-demo-api-key': apiKey
            }
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the marketCoinsDetails")
        return {status:500, response:`Internal server error in marketCoinsDetails fns`}
    }
}


export async function marketCoinsList(page_no:number) {
    try {
        const apiKey = process.env.X_CG_PRO_API_KEY!
        const apiUrl = `https://api.coingecko.com/api/v3/coins/markets`
        const response = await axios.get(apiUrl,{
            params:{
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 50,
                page: page_no,
                sparkline: true,
                price_change_percentage: '1h,24h,7d'
            },
            headers:{
                'x-cg-demo-api-key': apiKey   
            },
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the marketCoinsDetails")
        return {status:500, response:`Internal server error in marketCoinsDetails fns`}
    }
}


export async function marketCoinsList250(page_no:number) {
    try {
        const apiKey = process.env.X_CG_PRO_API_KEY!
        const apiUrl = `https://api.coingecko.com/api/v3/coins/markets`
        const response = await axios.get(apiUrl,{
            params:{
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 250,
                page: page_no,
                sparkline: true,
                price_change_percentage: '1h,24h,7d'
            },
            headers:{
                'x-cg-demo-api-key': apiKey   
            },
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the marketCoinsDetails")
        return {status:500, response:`Internal server error in marketCoinsDetails fns`}
    }
}

export async function getMarketChartData(days:string, id:string){
    try {
        const apiKey = process.env.X_CG_PRO_API_KEY!
        const apiUrl = `https://api.coingecko.com/api/v3/coins/${id}/market_chart`
        const response =  await axios.get(apiUrl, {
            params:{
                vs_currency:"usd",
                days:days,
                interval:days=="1"?"":"daily"
            },
            headers:{
                'x-cg-demo-api-key': apiKey   
            },
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the get market chart data")
        return {status:500, response:`Interval sever error in the getMarketChartData`}
    }
}


export async function marketCoinsListByCat(page_no:number, category:string) :Promise<{status:number, response:any[]}> {
    try {
        const apiKey = process.env.X_CG_PRO_API_KEY!
        const apiUrl = `https://api.coingecko.com/api/v3/coins/markets`
        const response = await axios.get(apiUrl,{
            params:{
                vs_currency: 'usd',
                order: 'market_cap_desc',
                per_page: 50,
                category: category,
                page: page_no,
                sparkline: true,
                price_change_percentage: '1h,24h,7d'
            },
            headers:{
                'x-cg-demo-api-key': apiKey   
            },
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the marketCoinsDetails")
        return {status:500, response:[]}
    }
}




export async function marketExchangePairs(market_base:string) {
    try {
        const token = await getToken()
        const apiUrl = process.env.API_URL!
        const response  = await axios.get(`${apiUrl}/market-data/${market_base}`,{
            headers:{
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        });
        if(response.status === 200) {
            return {status:200, response:response?.data?.data}
        } else {
            return {status:500, response:`Internal server error in marketExchangePairs fns`}
        }
    } catch (error) {
        console.log(error,"The error in the marketExchangePairs")
        return {status:500, response:`Internal server error in marketExchangePairs fns`}
        
    }
    
}