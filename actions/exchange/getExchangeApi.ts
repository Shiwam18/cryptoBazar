"use server";

import axios from "axios";

const getExchangeList = async (pageNumber:number) => {
    const Url = process.env.COIN_GECKO_EXCHANGE_API_URL || "https://api.coingecko.com/api/v3/exchanges";
    const APIUrl = `${Url}?per_page=${30}&page=${pageNumber}`
    const ApiKey = process.env.X_CG_PRO_API_KEY;

    try {
        const response = await axios.get(APIUrl)
        // console.log("This response corresponds to getExchangeList => ",response?.data)
        return {res:response?.data, status:200}; // Return the data instead of the entire response object
    } catch (error) {
        console.log("Error fetching exchange list: ", error);
        return {res:error, status:500} // Re-throw the error to handle it in the calling code
    }
};

export default getExchangeList;