import { getSpotExchange } from "@/actions/exchange/spot/getSpotExchange";
import { getSpotExchangeDtls } from "@/actions/exchange/spot/getSpotExchangeDtls";
import SpotCoinsDetails from "@/app/components/SpotCoinDetails/SpotCoinDetails";

export default async function spotcoins({params}:{params: {id:string} }){

    const {id} = params;
    const SpotExDtls = await getSpotExchangeDtls(id)
    return (
        <div className="container">
            <div>
                <SpotCoinsDetails ex_dtls={SpotExDtls.response} />
            </div>
        </div>
    )
}