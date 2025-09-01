import axios from "axios";

export default async function Trx2Dollar(){
    try {
        const response = await axios.get("https://api.binance.com/api/v3/ticker/price?symbol=TRXUSDT");
        return ({status:200, response});
    } catch (error) {
        return ({status:400, response:"error in fetching trx price!"})
    }
}