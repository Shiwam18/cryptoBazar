"use server"

import { getToken } from "@/actions/getToken";
import axios from "axios";


export async function getSpotExchange(page_no?:number){
    try {

        const token = await getToken();
        const api_url = `${process.env.API_URL_SPOT_EXCHANGE || "http://127.0.0.1:8000/exchange-list"}`;

        
        const response = await axios.get(api_url, {
            params: {
                page_no:page_no?page_no:1,
            },
            headers:{
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the getSpotExchange function")
        return {status:500, response:[]}
    }
}