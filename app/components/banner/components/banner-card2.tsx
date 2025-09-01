"use client"
import Link from "next/link";
import style from './banner-card.module.css'
import Image from "next/image";
import { IoSearch } from "react-icons/io5";
import { FaArrowRight, FaCaretDown } from "react-icons/fa";
import MyLineChart2 from "../../chart/chart2";
import MyLineChart from "../../chart/chart1";
import { useEffect, useState } from "react";
import getGlobalMetricsUSD from "@/actions/exchange/global-metrics/getGlobalMetrics";





const BannerCard2 = () => {
    const coinList =[
        { id: 1, name: "io.net   IO", image: "/assets/images/icon/io-coin.png", change:"13.93%" ,move: "down"},
        { id: 1, name: "AI Analysis Token   AIAT", image: "/assets/images/icon/ai-token.png", change:"8.02%" ,move: "up"},
        { id: 1, name: "Super Trump   STRUMP", image: "/assets/images/icon/super-trump.png", change:"9.73%" ,move: "down"},
        { id: 1, name: "MANTRA", image: "/assets/images/icon/mantra.png", change:"9.68%" ,move: "down"},
        
    ];
    const [globalMetrics, setGlobalMetrics] = useState<any>(null)

    useEffect(()=>{
      getGlobalMetricsUSD().then((res)=>{res?.status==200?setGlobalMetrics(res.response):setGlobalMetrics(null)})
    },[])
    console.log(globalMetrics,"The global metrics")
  return (
    <>
      <div className={style.bannerCard}>
      <div className={style.chartSingle}>
      <div className={style.chartSingleContent}>
        <h4>$ {globalMetrics?globalMetrics?.USD?.total_market_cap.toLocaleString('en-US', { maximumFractionDigits: 0 }):"2,572,576,604,106"} </h4>
        <p>Market Cap <span className={globalMetrics?.USD?.stablecoin_24h_percentage_change<0?style.down:style.up}><FaCaretDown /> {globalMetrics?Math.abs(globalMetrics?.USD?.stablecoin_24h_percentage_change).toFixed(2):"3.7"}%</span></p>
      </div>
      <div className={style.chartSingleChart}>

                        <MyLineChart  />
     
      </div>
      </div>
      <div className={style.chartSingle}>
      <div className={style.chartSingleContent}>
        <h4>$ {globalMetrics?globalMetrics?.USD?.total_volume_24h.toLocaleString('en-US', {maximumFractionDigits: 0}):"119,738,302,159"}</h4>
        <p>24h Trading Volume</p>
      </div>
      <div className={style.chartSingleChart}>

                        <MyLineChart2 />

      </div>
      </div>
      
      </div>

    </>
  )
}
export default BannerCard2;