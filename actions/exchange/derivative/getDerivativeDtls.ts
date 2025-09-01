"use server"

import { getToken } from "@/actions/getToken";
import axios from "axios";

export default async function getDervativeList(page_no:number=1, per_page:number=30){
    const token = await getToken();
    const apiUrl = `${process.env.API_URL}/derivative-exchange-list`;
    try {
        const response = await axios.get(apiUrl, {
            params:{
                per_page:per_page,
                page_no:page_no
            },
            headers:{
                'Accept': 'application/json',
                'Authorization': `Bearer ${token}`,
            }
        })
        return {status:200, response:response?.data}
    } catch (error) {
        console.log(error,"The error in the getDervativeList function")
        return {status:500, response:[]}
    }
}