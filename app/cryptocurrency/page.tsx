import { getCryptoTags } from "@/actions/getCryptoTags";
import ExchangeForm from "../components/Crypto-form/CryptoForm";
import { getHasingAlgo } from "@/actions/getHasingAlgo";
import { getFormDataFormid } from "@/actions/getFormdata";

export default async function cryptocurrency({ searchParams }: { searchParams: { formid?: string } }){
    const formId = searchParams.formid?parseInt(searchParams.formid, 10):null
    console.log(formId, "this is formId")
    const cryptoTags = await getCryptoTags();
    const hasingAlgo = await getHasingAlgo();
    const submittedData = await getFormDataFormid(formId);
    // console.log("first formid is fetched here : ", formId);
    return (
        <>
            <div className="container">
                <ExchangeForm cryptoTags={cryptoTags} hasingAlgo = {hasingAlgo} data={submittedData.data} formId={formId}/>

            </div>

        </>
    )
}