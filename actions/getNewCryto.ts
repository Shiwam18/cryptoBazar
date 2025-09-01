"use server"

import axios from "axios"

const getNewCrypto = async() => {
    const response = axios.get(`https://pro-api.coinmarketcap.com/v1/cryptocurrency/listings/latest?CMC_PRO_API_KEY=${process.env.CMC_API_KEY}`)
    return response;
}

export default getNewCrypto;