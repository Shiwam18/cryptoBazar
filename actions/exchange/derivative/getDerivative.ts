"use server"

import { getToken } from "@/actions/getToken";
import axios from "axios";

export default async function getDervativedtls(exchange_id:string){
    const token = await getToken();
    const apiUrl = `${process.env.API_URL}/derivative-exchange-details/${exchange_id}`;
    try {
        const response = await axios.get(apiUrl, {
            headers:{
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the getDervativeList function")
        return {status:500, response:{}}
    }
}