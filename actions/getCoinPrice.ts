import axios from "axios"
import { encryptRequest,decryptRequest } from "../utils/encode-decode"

const getCoinPrice = async (sesId:any, accKey:any) => {
    let requestData = {
        sessionId : encryptRequest(sesId),
        accessKey : btoa(accKey),
        reqDate : new Date()
    }
    try {
        const result = await axios.post("https://apis.elpcoinx.com/server2/v1/account/get-basic-settings", {
            sessionId: requestData.sessionId,
            accessKey: requestData.accessKey,
            reqDate: requestData.reqDate,
        })

        const finalres= decryptRequest(result.data.data.sessionId);

        console.log(finalres, "final result");
        return ({status:200, data:finalres[0]});
    } catch (error) {
        console.log("error in api request : ", error)
        return ({status:400, data:`${error}, this is value of error.`});
    }
}

export default getCoinPrice;