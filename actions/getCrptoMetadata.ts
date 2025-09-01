import axios from "axios";

export default async function getURL(id:any) {
    try {
        const response= await axios.get(`https://pro-api.coinmarketcap.com/v2/cryptocurrency/info?CMC_PRO_API_KEY=${process.env.CMC_API_KEY}&id=${id}`);
        // console.log(response?.data?.data.is_hidden, "this response is in getcrypto data")
        return response;
    } catch (error) {
        console.log(error)
    }
}