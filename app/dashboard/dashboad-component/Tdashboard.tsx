"use client"
import Link from "next/link";
import style from "./dashboard.module.css"
import { LuDownload } from "react-icons/lu";
import { MdOutlineShowChart, MdCandlestickChart } from "react-icons/md";

import Conveter from "../converter/Converter";
import HistoryData from "../history/History";

import Compare from "../compare/compare";
import DashboardSidebar from "../sidebar/sidebar";
import TradingViewChart from "@/app/components/chart/chart5";

import { useSession } from "next-auth/react";
import getCoinPrice from "@/actions/getCoinPrice";
import { useEffect, useState } from "react";

import { getMarketChartData } from "@/actions/exchange/coingecko/getMarketData";
import { MarketCapChart } from "@/app/components/chart/MarketCapChart";

import { useParams } from "next/navigation";
import Transation from "../transation/transation";
export default function Tdashboard({finalData, newCoinData, cg_response}:{finalData:any, newCoinData:any, cg_response:any}) {
  // console.log(newCoinData, "this is new coin data")
  // console.log(finalData, "this is final data")
  const params = useParams();

  const Symbol:string = cg_response?.symbol?cg_response?.symbol.toUpperCase():params?.id;
  const coinSymbol:string = Symbol+"USDT"

  const session= useSession();
  const sesssionId = session?.data?.user?session?.data?.user?.email:"abc";
  const accKey="123hjY456";
  const [encryptedPrice, setEncryptedPrice] = useState<any>();




  const [prices, setPrices] = useState(cg_response?.market_data?.sparkline_7d?.price)
  const [candlechart, setCandleChart] = useState(false);
  const [interval, setInterval] = useState<"7D" | "1D" | "1M" | "1Y" | "ALL">("7D");
  const [marketChartData, setMarketChartData] = useState([])
  const [marketChartVisible, setMarketChartVisible] = useState(false);
  useEffect(()=>{
    const getencryptedPrice = async()=> {
      const price = await getCoinPrice(sesssionId, accKey)
      setEncryptedPrice(price);
      
    };
    getencryptedPrice();
  }, [])

  useEffect(()=>{
    getMarketData();
  },[interval])

  useEffect(()=>{
    getMarketData();
  },[])


  
  
  const getMarketData = async()=>{
    const Mdata = await getMarketChartData(interval=="1D"?"1":interval=="1M"?"30":interval=="7D"?"7":"360", cg_response?.id)
    Mdata?.status==200?setMarketChartData(Mdata.response.market_caps):setMarketChartData([])
  }
    return(
        <>
      <section className="dashboard section-padding">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className={style.dashboardHeader}>
                <ul>
                  <li>
                    <Link href={"#Chart"} className={style.active}>
                      Chart
                    </Link>
                  </li>
                  <li>
                    <Link href={"#Market"}>Markets</Link>
                  </li>
                  <li>
                    <Link href={"#News"}>News</Link>
                  </li>
                  {/* <li>
                    <Link href={"#"}>Similar Coins</Link>
                  </li> */}
                  <li>
                    <Link href={"#About"}>About</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="col-md-8">
              <div className={style.dashboardHead}>
                <div className={style.dashboardHeadleft}>
                  <ul className="nav nav-tabs dashboardtabHead">
                    <li className="nav-item">
                      <a
                        className="nav-link active"
                        data-bs-toggle="tab"
                        href="#price"
                        onClick={()=>setMarketChartVisible(false)}
                      >
                        Price
                      </a>
                    </li>
                    <li className="nav-item">
                      <a
                        className="nav-link"
                        data-bs-toggle="tab"
                        href="#marketcap"
                        onClick={()=>setMarketChartVisible(true)}
                      >
                        Market Cap
                      </a>
                    </li>
                    {/* <li className="nav-item">
                      <a
                        className="nav-link"
                        data-bs-toggle="tab"
                        href="#tradingview"
                      >
                        Trading view
                      </a>
                    </li> */}
                  </ul>
                  <ul
                    className={`${style.dashboardHeadleftRight} dashboardtabHead`}
                  >
                    {marketChartVisible===true?<></>:<><li>
                      <Link href={"#"} className={`nav-link ${candlechart==true?"":"active"}`} onClick={()=>setCandleChart(false)}>
                        <MdOutlineShowChart />{" "}
                      </Link>
                    </li>
                    <li>
                      <Link href={"#"} className={`nav-link ${candlechart==true?"active":""}`} onClick={()=>setCandleChart(true)}>
                        <MdCandlestickChart />{" "}
                      </Link>
                    </li></>}
                  </ul>
                  <ul
                    className={`${style.dashboardHeadRightleft} dashboardtabHead`}
                  >
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("1D")} className={`nav-link ${interval=="1D"?"active":""}`}>
                        1D
                      </Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("7D")} className={`nav-link ${interval=="7D"?"active":""}`}>7D</Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("1M")} className={`nav-link ${interval=="1M"?"active":""}`}>1M</Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("1Y")} className={`nav-link ${interval=="1Y"?"active":""}`}>1Y</Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("ALL")} className={`nav-link ${interval=="ALL"?"active":""}`}>ALL</Link>
                    </li>
                    {/* <li>
                      <Link href={"#"}>LOG</Link>
                    </li> */}
                  </ul>
                </div>
                {/* <div className={style.dashboardHeadleft}>
                  <ul
                    className={`${style.dashboardHeadRightleft} dashboardtabHead`}
                  >
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("1D")} className={`nav-link ${interval=="1D"?"active":""}`}>
                        1D
                      </Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("7D")} className={`nav-link ${interval=="7D"?"active":""}`}>7D</Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("1M")} className={`nav-link ${interval=="1M"?"active":""}`}>1M</Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("1Y")} className={`nav-link ${interval=="1Y"?"active":""}`}>1Y</Link>
                    </li>
                    <li>
                      <Link href={"#"} onClick={()=>setInterval("ALL")} className={`nav-link ${interval=="ALL"?"active":""}`}>ALL</Link>
                    </li>
                    <li>
                      <Link href={"#"}>LOG</Link>
                    </li>
                  </ul>
                  <div className={style.dashboardHeadRightRight}>
                    <button className={style.downloadbtn}>
                      <LuDownload />
                    </button>
                    <div className={`${style.switch} form-check form-switch`}>
                      <label
                        className="form-check-label"
                        htmlFor="flexSwitchCheckChecked"
                      >
                        Show annotations
                      </label>
                      <input
                        className="form-check-input"
                        type="checkbox"
                        role="switch"
                        id="flexSwitchCheckChecked"
                      />
                    </div>
                  </div>
                </div> */}
              </div>
            </div>
            <div className="col-lg-8">
              <div className="tab-content" id="Chart">
                <div className="tab-pane container active" id="price" >
                  <TradingViewChart coinSymbol={coinSymbol} candlechart={candlechart} chartType={interval} marketChart={false} />
                </div>
                <div className="tab-pane container fade" id="marketcap">
                  {marketChartData.length?<MarketCapChart prices={marketChartData} color="#8884d8" />:<></>}
                </div>
                {/* <div className="tab-pane container fade" id="tradingview">
                <SparklineChart prices={prices}/>
                </div> */}
              </div>
              <Compare finalData={finalData} newCoinData={newCoinData} cg_response={cg_response} /> 
              <div className="row">



                  
                <div className="col-md-12 mb-3 mb-lg-4" id="Market">
                  {/* <h2 className={style.sectionHead}>{ params?.id.toString().toUpperCase()}</h2> */}
                  <Transation finalData={finalData} newCoinData={newCoinData} encryptedPrice = {encryptedPrice} cg_response={cg_response} />
                </div>
                {/* <div className="col-md-4 mb-3 mb-lg-4">
                  <h2 className={style.sectionHead}> { newCoinData?.data?.project_symbol?newCoinData?.data?.project_symbol:finalData[0]?.symbol } Converter</h2>
                  <Conveter finalData={finalData} newCoinData={newCoinData} cg_response={cg_response}/>
                </div>
                <div className="col-md-8 mb-3 mb-lg-4">
                  <h2 className={style.sectionHead}>{ newCoinData?.data?.project_symbol?newCoinData?.data?.project_symbol:finalData[0]?.symbol} Historical Price</h2>
                  <HistoryData cg_response={cg_response}/>
                </div> */}
              </div>
            </div>
            <div className="col-lg-4 ">
              <DashboardSidebar finalData={finalData} newCoinData={newCoinData} encryptedPrice = {encryptedPrice} cg_response={cg_response}  />
            </div>
          </div>
        </div>
      </section>

      

      <section id="About" className={`${style.faq} faq`}>
        <div className="container">
          <div className="section-head pb-3">
            <h2 className="section-title">About {params.id.toString()}</h2>
          </div>
          <div className="accordion" id="accordionExample">
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  className="accordion-button"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="true"
                  aria-controls="collapseOne"
                >
                  1. What Is {params.id.toString()} ({cg_response?.symbol.toUpperCase()})?
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse show"
                aria-labelledby="headingOne"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <p>
                    {params.id.toString()} is a decentralized open-source blockchain system
                    that features its own cryptocurrency, Ether. {cg_response?.symbol.toUpperCase()} works as a
                    platform for numerous other cryptocurrencies, as well as for
                    the execution of decentralized smart contracts.
                  </p>
                  <p>
                    {params.id.toString()} was first described in whitepaper by Vitalik
                    Buterin. Buterin, along with other co-founders, secured
                    funding for the project in an online public crowd sale in
                    the summer of 2014. The project team managed to raise $18.3
                    million in Bitcoin, and {params.id.toString()}&rsquo;s price in the
                    Initial Coin Offering (ICO) was $0.311, with over 60 million
                    Ether sold. Taking Ethereum&rsquo;s price now, this puts the
                    return on investment (ROI) at an annualized rate of over
                    270%, essentially almost quadrupling your investment every
                    year since the summer of 2014.
                  </p>
                  <p>
                    The {params.id.toString()} Foundation officially launched the blockchain
                    on July 30, 2015, under the prototype codenamed
                    &ldquo;Frontier.&rdquo; Since then, there has been several
                    network updates &mdash; &ldquo;Constantinople&rdquo; on Feb.
                    28, 2019, &ldquo;Istanbul&rdquo; on Dec. 8, 2019,
                    &ldquo;Muir Glacier&rdquo; on Jan. 2, 2020,
                    &ldquo;Berlin&rdquo; on April 14, 2021, and most recently on
                    Aug. 5, 2021, the &ldquo;London&rdquo; hard fork.
                  </p>
                  <p>
                    {params.id.toString()}&rsquo;s own purported goal is to become a global
                    platform for decentralized applications, allowing users from
                    all over the world to write and run software that is
                    resistant to censorship, downtime and fraud.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  2. What Makes {params.id.toString()} Unique?
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <p>
                    {params.id.toString()} is a decentralized open-source blockchain system
                    that features its own cryptocurrency, Ether. ETH works as a
                    platform for numerous other cryptocurrencies, as well as for
                    the execution of decentralized smart contracts.
                  </p>
                  <p>
                    {params.id.toString()} was first described in a 2013 whitepaper by Vitalik
                    Buterin. Buterin, along with other co-founders, secured
                    funding for the project in an online public crowd sale in
                    the summer of 2014. The project team managed to raise $18.3
                    million in Bitcoin, and Ethereum&rsquo;s price in the
                    Initial Coin Offering (ICO) was $0.311, with over 60 million
                    Ether sold. Taking Ethereum&rsquo;s price now, this puts the
                    return on investment (ROI) at an annualized rate of over
                    270%, essentially almost quadrupling your investment every
                    year since the summer of 2014.
                  </p>
                  <p>
                    The {params.id.toString()} Foundation officially launched the blockchain
                    on July 30, 2015, under the prototype codenamed
                    &ldquo;Frontier.&rdquo; Since then, there has been several
                    network updates &mdash; &ldquo;Constantinople&rdquo; on Feb.
                    28, 2019, &ldquo;Istanbul&rdquo; on Dec. 8, 2019,
                    &ldquo;Muir Glacier&rdquo; on Jan. 2, 2020,
                    &ldquo;Berlin&rdquo; on April 14, 2021, and most recently on
                    Aug. 5, 2021, the &ldquo;London&rdquo; hard fork.
                  </p>
                  <p>
                    {params.id.toString()}&rsquo;s own purported goal is to become a global
                    platform for decentralized applications, allowing users from
                    all over the world to write and run software that is
                    resistant to censorship, downtime and fraud.
                  </p>
                </div>
              </div>
            </div>
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                  3. History of {params.id.toString()}
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <p>
                    {params.id.toString()} is a decentralized open-source blockchain system
                    that features its own cryptocurrency, Ether. {coinSymbol} works as a
                    platform for numerous other cryptocurrencies, as well as for
                    the execution of decentralized smart contracts.
                  </p>
                  <p>
                    {params.id.toString()} was first described in a 2013 whitepaper by Vitalik
                    Buterin. Buterin, along with other co-founders, secured
                    funding for the project in an online public crowd sale in
                    the summer of 2014. The project team managed to raise $18.3
                    million in Bitcoin, and {params.id.toString()}&rsquo;s price in the
                    Initial Coin Offering (ICO) was $0.311, with over 60 million
                    Ether sold. Taking {params.id.toString()}&rsquo;s price now, this puts the
                    return on investment (ROI) at an annualized rate of over
                    270%, essentially almost quadrupling your investment every
                    year since the summer of 2014.
                  </p>
                  <p>
                    The {params.id.toString()} Foundation officially launched the blockchain
                    on July 30, 2015, under the prototype codenamed
                    &ldquo;Frontier.&rdquo; Since then, there has been several
                    network updates &mdash; &ldquo;Constantinople&rdquo; on Feb.
                    28, 2019, &ldquo;Istanbul&rdquo; on Dec. 8, 2019,
                    &ldquo;Muir Glacier&rdquo; on Jan. 2, 2020,
                    &ldquo;Berlin&rdquo; on April 14, 2021, and most recently on
                    Aug. 5, 2021, the &ldquo;London&rdquo; hard fork.
                  </p>
                  <p>
                    {params.id.toString()}&rsquo;s own purported goal is to become a global
                    platform for decentralized applications, allowing users from
                    all over the world to write and run software that is
                    resistant to censorship, downtime and fraud.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
    )

}