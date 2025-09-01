"use server"
import { getToken } from "@/actions/getToken";
import axios from "axios";


export async function getSpotExchangeDtls(exchange:string){
    try {

        const token = await getToken();
        
        const api_url = `https://api.coingecko.com/api/v3/exchanges/${exchange}`;
        const response = await axios.get(api_url,{
            headers:{
                'Accept': 'application/json',
                "Authorization": `Bearer ${token}`
            }
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the getSpotExchangeDtls function")
        return {status:500, response:{}}
    }
}