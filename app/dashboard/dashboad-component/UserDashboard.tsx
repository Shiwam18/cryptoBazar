"use client";
import React, { createContext, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import axios from "axios";
import Tdashboard from "./Tdashboard";
import Loader from "../../components/Loader";

export const marketContext = createContext<any>(null);

export default function UserDashBoard({ApiData, newCoinData, cg_response, marketPairData}:{ApiData:any[], newCoinData:any, cg_response:any, marketPairData:any[]}) {
//  console.log(ApiData, "this is api data")
  

  // const searchParams = useSearchParams();
  // const paramsVal = new URLSearchParams(searchParams);
  // const id:any=paramsVal.get("id") ? paramsVal.get("id") : ""

 
  // const finalData = Array.isArray(ApiData)?ApiData.filter((item:any, index:any)=>{
  //   return item.id === parseInt(id)
  // }):[];
  const finalData = ApiData;
  
  
  // console.log(cg_response.links.blockchain_site, "cg_response in user dashboard");

  return (
    <marketContext.Provider value={{ marketPairData }}>
    {

      finalData? <Tdashboard finalData={finalData} newCoinData={newCoinData} cg_response={cg_response}/> : <Loader/>
      

    }
    </marketContext.Provider>
    
  );
}