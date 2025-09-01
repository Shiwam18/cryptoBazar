import getDervativedtls from "@/actions/exchange/derivative/getDerivative";
import DerivativesDtls from "@/app/components/SpotCoinDetails/DerivativeDetails";


export default async function derivative({params}:{params: {id:string} }){

    const {id} = params;
    const DerivativeExDtls = await getDervativedtls(id)
    return (
        <div className="container">
            <div>
            <DerivativesDtls ex_dtls={DerivativeExDtls?.response} />
            </div>
        </div>
    )
}