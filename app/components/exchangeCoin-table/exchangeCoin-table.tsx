"use client"
import Link from 'next/link'
import style from '../coin-table/coin-table.module.css'
import { BiCategory } from 'react-icons/bi'
import { TfiMenuAlt } from "react-icons/tfi"
import { SlLockOpen } from 'react-icons/sl'
import Image from 'next/image'
import { VscSettings } from 'react-icons/vsc'
import { FaCaretDown, FaCaretUp } from 'react-icons/fa'
import { useEffect, useState } from 'react'

import MyLineChart from '../chart/chart1'
import axios from 'axios'
import { useRouter } from 'next/navigation'
import { getNewCoins } from '@/actions/getFormdata'


export default function ExchangeCoinTable({encryptedPrice}:{encryptedPrice:any}){

  const exchanges = [
    {
      rank: 1,
      logo: "Binance logo",
      name: "Binance",
      tradingVolume24h: "$31,935,206,596",
      avgLiquidity: 881,
      weeklyVisits: "15,160,604",
      markets: 1709,
      coins: 445,
      fiatSupported: ["EUR", "GBP", "BRL", "+8 more"],
      volumeGraph7d: "270-price-graph",
    },
    {
      rank: 2,
      logo: "Bybit logo",
      name: "Bybit",
      tradingVolume24h: "$6,656,184,471",
      avgLiquidity: 699,
      weeklyVisits: "5,233,245",
      markets: 1067,
      coins: 695,
      fiatSupported: ["USD", "EUR", "GBP", "+3 more"],
      volumeGraph7d: "521-price-graph",
    },
    {
      rank: 3,
      logo: "Coinbase Exchange logo",
      name: "Coinbase Exchange",
      tradingVolume24h: "$5,878,224,048",
      avgLiquidity: 732,
      weeklyVisits: "64,065",
      markets: 411,
      coins: 265,
      fiatSupported: ["USD", "EUR", "GBP"],
      volumeGraph7d: "89-price-graph",
    },
    {
      rank: 4,
      logo: "OKX logo",
      name: "OKX",
      tradingVolume24h: "$5,196,746,488",
      avgLiquidity: 698,
      weeklyVisits: "5,079,656",
      markets: 797,
      coins: 307,
      fiatSupported: ["AED", "ARS", "AUD", "+43 more"],
      volumeGraph7d: "294-price-graph",
    },
    {
      rank: 5,
      logo: "Upbit logo",
      name: "Upbit",
      tradingVolume24h: "$11,372,925,179",
      avgLiquidity: 568,
      weeklyVisits: "2,287,713",
      markets: 398,
      coins: 220,
      fiatSupported: ["KRW"],
      volumeGraph7d: "351-price-graph",
    },
    {
      rank: 6,
      logo: "Bitget logo",
      name: "Bitget",
      tradingVolume24h: "$4,571,862,165",
      avgLiquidity: 689,
      weeklyVisits: "5,030,483",
      markets: 1217,
      coins: 843,
      fiatSupported: ["USD", "EUR", "GBP", "+12 more"],
      volumeGraph7d: "513-price-graph",
    },
    {
      rank: 7,
      logo: "Kraken logo",
      name: "Kraken",
      tradingVolume24h: "$1,875,450,316",
      avgLiquidity: 746,
      weeklyVisits: "1,383,356",
      markets: 1037,
      coins: 400,
      fiatSupported: ["USD", "EUR", "GBP", "+4 more"],
      volumeGraph7d: "24-price-graph",
    },
    {
      rank: 8,
      logo: "KuCoin logo",
      name: "KuCoin",
      tradingVolume24h: "$1,530,345,315",
      avgLiquidity: 635,
      weeklyVisits: "1,788,161",
      markets: 1296,
      coins: 821,
      fiatSupported: ["USD", "AED", "ARS", "+45 more"],
      volumeGraph7d: "311-price-graph",
    },
    {
      rank: 9,
      logo: "HTX logo",
      name: "HTX",
      tradingVolume24h: "$2,770,281,821",
      avgLiquidity: 514,
      weeklyVisits: "3,289,264",
      markets: 858,
      coins: 717,
      fiatSupported: ["ALL", "AUD", "BRL", "+47 more"],
      volumeGraph7d: "102-price-graph",
    },
    {
      rank: 10,
      logo: "Bitfinex logo",
      name: "Bitfinex",
      tradingVolume24h: "$473,907,705",
      avgLiquidity: 612,
      weeklyVisits: "134,183",
      markets: 372,
      coins: 172,
      fiatSupported: ["USD", "EUR", "GBP", "+1 more"],
      volumeGraph7d: "37-price-graph",
    },
    // Add more exchanges here following the same format
  ];
  

  const [topCoins, setTopCoins] = useState([]);
  const [error, setError] = useState(null);
  const [finalData, setFinalData] = useState();
  const [listedCoins,setListedCoins] = useState<any>([]);

  useEffect(()=>{
    async function fetchTopTenCoins() {
      try {
        const response = await axios.post("../../api/getTopTen/");
        if (response.status !== 200) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = response?.data?.data;
        
        setTopCoins(data);
      } catch (error: any) {
        setError(error.message);
      }
    }
    async function NewCoins() {
      const response= await getNewCoins();
      if(response.status==200) {
        setListedCoins(response.data);
      }
    }

    NewCoins();
    fetchTopTenCoins();
  }, [])
  // console.log(topCoins, "the apiresponse")
    const [currentPage, setCurrentPage] = useState(1);
    const totalPages = 112;
  
    const handlePageChange = (pageNumber:number) => {
      setCurrentPage(pageNumber);
    };
    const router = useRouter();
    const handleCryptoClick = (id:any) => {
      // console.log(id, "the id is given!")
      router.push(`/ranking/exchanges/${id}`)
    }
    return(
        <>
            <section className={style.coinTable}>
            
                <div className='container'>
                <div className={style.coinTableHead}>
         
                    <div className={style.coinTableHeadInner}>
                        <div className={style.coinTableHeadSingle}>
                            <Link href={'#'} className={`${style.CoinHeadLink} ${style.active}`}><BiCategory /> All</Link>
                            <Link href={'#'} className={style.CoinHeadLink}><TfiMenuAlt /> Categories</Link>
                            <Link href={'#'} className={style.CoinHeadLink}><SlLockOpen /> Token Unlocks</Link>
                            <Link href={'#'} className={style.CoinHeadLink}> NFTs</Link>
                        </div> 
                        <div className={`${style.coinTableHeadSingle} d-none d-lg-inline-block` }>
                            <Link href={'#'} className={style.CoinHeadBtn}> <Image width={0} height={0} sizes="100vw" style={{ width: '20px', height: 'auto' }} src={'/assets/images/icon/trending2.png'} alt="" className={'img-fluid'} />
                             Memes</Link>
                             <Link href={'#'} className={style.CoinHeadBtn}> <Image width={0} height={0} sizes="100vw" style={{ width: '20px', height: 'auto' }} src={'/assets/images/icon/trending2.png'} alt="" className={'img-fluid'} />
                             Strategy Games</Link>
                             <Link href={'#'} className={style.CoinHeadBtn}> <Image width={0} height={0} sizes="100vw" style={{ width: '20px', height: 'auto' }} src={'/assets/images/icon/trending2.png'} alt="" className={'img-fluid'} />
                             AI</Link>
                             
                        </div>
                        <div className={style.coinTableHeadSingle}>
                            <Link href={'#'} className={style.CoinHeadLink}><VscSettings /> Customize</Link>
                        </div> 
                    </div>
                
                    </div>
                    <div className={`${style.CoinTableList} coin-table` }>
                    <div className='table-responsive'>
                      
                        <table className='table'>
                            <thead>
                                <tr>

                               
                                    <th html-width="50px">#</th>
                                    <th html-width="200px">Name</th>
                                    <th html-width="132px">Price</th>
                                    <th html-width="120px">1h %</th>
                                    <th html-width="120px">24h %</th>
                                    <th html-width="180px">7d %</th>
                                    <th html-width="175px">Market Cap</th>
                                    <th html-width="240px">Volume(24h)</th>
                                    <th html-width="240px">Circulating Supply</th>
                                    <th >Last 7 Days</th>
                                    
                                </tr>
                            </thead>
                            <tbody>
                              
                          {/* {
                            listedCoins.map((item:any, index:any)=>(
                              <tr key={index}>
                                <td><a href={`/ranking/exchanges/${item?.project_name}`}>  {item.id}  </a> </td>
                                <td ><a href={`/ranking/exchanges/${item?.project_name}`}> 
                                  { <Image src={`${item.logo_link?item.logo_link:`https://s2.coinmarketcap.com/static/img/coins/64x64/${item?.name}.png`}`} alt="btc" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/>} 
                                  {item.project_name}</a>
                                </td>

                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}>$ {item?.launch_price?parseFloat(item.launch_price).toFixed(2):parseFloat(encryptedPrice?.data?.coin_initial_value).toFixed(2)} </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}> <span className={item?.percent_change_24h<0?style.down:style.up}><FaCaretDown />{item.percent_change_24h?item.percent_change_24h: "N/A"}</span> </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}> <span className={item?.percent_change_1h<0?style.down:style.up}><FaCaretDown />{item.percent_change_24h? item?.percent_change_1h : "N/A"}</span> </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}> <span className={item?.quote?.USD?.percent_change_7D<0?style.down:style.up}><FaCaretDown /> {item?.percent_change_7d? item?.percent_change_7d : 0}</span> </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}> {item?.total_supply? item?.total_supply : 0} </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}> {item.quote? item?.quote?.USD?.volume_24h : 0} <small></small> </a></td>  
                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}> {item?.circulating_supply?item?.circulating_supply:"N/A"}</a></td>
                                <td > <a href={`/ranking/exchanges/${item?.project_name}`}> <MyLineChart/> </a></td>
                              
                              </tr>
                            ))
                          } */}
                          {
                            topCoins.map((item:any, index) => (
                                <tr key={item.id} onClick={(e)=>handleCryptoClick(item?.id)}>
                                <td><a href={`/ranking/exchanges/${item?.name}`}>  {item?.id}  </a></td>
                                <td ><a href={`/ranking/exchanges/${item?.name}`}> 
                                  { <Image src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${item?.id}.png`} alt="btc" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/>} 
                                  {item.name}</a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> ${ item.quote? parseFloat(item.quote.USD.price).toFixed(2) : 0} </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> <span className={item?.quote?.USD?.percent_change_24h<0?style.down:style.up}><FaCaretDown />{item.quote? parseFloat(item?.quote?.USD?.percent_change_24h).toFixed(4) : 0}</span> </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> <span className={item?.quote?.USD?.percent_change_1h<0?style.down:style.up}><FaCaretDown />{item.quote? parseFloat(item?.quote?.USD?.percent_change_1h).toFixed(4) : 0}</span> </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> <span className={item?.quote?.USD?.percent_change_7D<0?style.down:style.up}><FaCaretDown /> {item.quote? parseFloat(item?.quote?.USD?.percent_change_7d).toFixed(4) : 0}</span> </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> ${item.quote? parseFloat(item?.quote?.USD?.market_cap).toFixed(4) : 0} </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> ${item.quote? parseFloat(item?.quote?.USD?.volume_24h).toFixed(4) : 0} <small></small> </a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> {parseFloat(item.circulating_supply).toFixed(4)}</a></td>
                                <td > <a href={`/ranking/exchanges/${item?.name}`}> <MyLineChart/> </a></td>
                                </tr>
                            ))
                            }
                            </tbody>
                        </table>
                        </div>
                    </div>
                    <div className={style.coinTableFooter}>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 text-center text-md-start mt-3 mt-md-0'>
                            <p>Find out how we work by clicking here.   <Link href={'#'}>Read More</Link> </p>
                        </div>
                      </div>
                    </div>
                </div>
            </section>
        </>
    )
} 
