"use server"
import axios from "axios";

export const getCrypto = async (start:number) => {
    const startingFrom = ((start-1)*50)+1;

    try {
        const response = await axios.get(`https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?CMC_PRO_API_KEY=${process.env.CMC_API_KEY}&start=${startingFrom}&limit=${50}`)
        // console.log(response.data,"this is listing latest in server actions");
        return {response:response?.data , status:200};
    } catch (error) {
        console.log(error, "error in the catch section of getCrypto");
        return {response:[], status:500};
    }
}


export const fullCryptoList = async()=>{
    try {
        const response = await axios.get(`https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?CMC_PRO_API_KEY=${process.env.CMC_API_KEY}`)
        // console.log(response.data,"this is listing latest in server actions");
        return {response:response?.data?.data , status:200};
    } catch (error) {
        // console.log(error, "error in the catch section of fullCryptoList");
        return {error, status:500};
    }
}