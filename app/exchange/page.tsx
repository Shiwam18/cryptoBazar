import { getCryptoTags } from "@/actions/getCryptoTags";
import ExchangeForm2 from "../components/Crypto-form/exchange-form";
import { getHasingAlgo } from "@/actions/getHasingAlgo";
import { getFormDataFormid } from "@/actions/getFormdata";
import ExchangeForm from "../components/Crypto-form/CryptoForm";

export default async function exchanges({ searchParams }: { searchParams: { formid?: string } }){
    const formId = searchParams.formid?parseInt(searchParams.formid, 10):null
    console.log(formId, "this is formId")
    const cryptoTags = await getCryptoTags();
    const hasingAlgo = await getHasingAlgo();
    const submittedData = await getFormDataFormid(formId);
    // console.log(submittedData, "the submitted data")
    // console.log("first formid is fetched here : ", formId);
    return (
        <>
            <div className="container">
                <ExchangeForm cryptoTags={cryptoTags} hasingAlgo = {hasingAlgo} data={submittedData.data} formId={formId}/>
            </div>

        </>
    )
}