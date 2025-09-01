import { Suspense } from "react";
import UserDashboard from "../dashboad-component/UserDashboard";
import Loader from "../../components/Loader";
import { GetServerSideProps } from "next";
import { getFormDataFormid } from "@/actions/getFormdata";
import getNewCrypto from "@/actions/getNewCryto";
import { marketCoinsDetails, marketExchangePairs } from "@/actions/exchange/coingecko/getMarketData";


export default async function Dashboard({params, searchParams}: {
  params: { id: string }
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  
  
  

  const AlldataFromApi = await getNewCrypto();
  
  const newCoinData = await getFormDataFormid(parseInt(params.id));
  
  const dataFromApi = Array.isArray(AlldataFromApi?.data?.data)?AlldataFromApi?.data?.data.filter((item:any, index:any)=>{
    return item.id === parseInt(params.id)
  }):[];

  const cg_response = await marketCoinsDetails(params.id)

  const marketPairsData = await marketExchangePairs(cg_response.response?.symbol?cg_response.response?.symbol.toUpperCase():"ETH");
  
  
  
  
  return (
    <Suspense fallback={<Loader/>}>
  

    <UserDashboard ApiData = {dataFromApi} newCoinData={newCoinData} cg_response={cg_response?.response} marketPairData = {marketPairsData?.response} />
     
    </Suspense>
  );
}
