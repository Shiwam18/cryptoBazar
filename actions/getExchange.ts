"use server"

import axios from "axios"

export default async function getExchange() {

    try {
        const response = await axios.get(`https://pro-api.coinmarketcap.com/v1/exchange/map?CMC_PRO_API_KEY=${process.env.CMC_API_KEY}`);
        // console.log(response?.data,"exchange map response in serveractions");
        return ({status:200, response:response?.data});
    } catch (error) {
        console.log(`error in api call of exchange map :${error}`)
        return ({status:400, response:`error in api call of exchange map :${error}`})
    }
}