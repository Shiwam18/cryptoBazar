"use client"
import Link from 'next/link'
import style from './coin-table.module.css'
import { BiCategory } from 'react-icons/bi'
import { TfiMenuAlt } from "react-icons/tfi"
import { SlLockOpen } from 'react-icons/sl'
import Image from 'next/image'
import { VscSettings } from 'react-icons/vsc'
import { FaCaretDown, FaCaretUp } from 'react-icons/fa'
import { useEffect, useState } from 'react'
import Pagination from '../pagination/pagination'
import MyLineChart from '../chart/chart1'
import axios from 'axios'
import { usePathname, useRouter } from 'next/navigation'
import { getNewCoins } from '@/actions/getFormdata'
import { parse } from 'path'
import CoinTableChart from '../chart/cointableChart'
import MyLineChart2 from '../chart/chart2'
import MyLineChart4 from '../chart/chart4'
import Trx2Dollar from '@/actions/getTrx2Dollar'
import { getCrypto } from '@/actions/getCrypto'
import { marketCoinsList } from '@/actions/exchange/coingecko/getMarketData'
import { SparklineChart } from '../chart/SparkLineChart'
import { TableShimmerUi } from '../shimmerUi/TableShimmerUi'




export default function CoinTable({encryptedPrice}:{encryptedPrice:any}){

  
  const pathname = usePathname();
  const [loading, setLoading] = useState<boolean>(true);
  const [topCoins, setTopCoins] = useState<any>([]);
  const [Trxprice, setTrxPrice] = useState<any>();
  const [finalData, setFinalData] = useState();
  const [listedCoins,setListedCoins] = useState<any>([]);
  const [error, setError] = useState<any>();
  const generateRandom = () => {
    return Math.random()*3;
  }

  useEffect(()=>{
    Trx2Dollar().then((res)=>setTrxPrice(res));
    
  }, [])


  const [currentPage, setCurrentPage] = useState<number>(1);
    const totalPages = 100;
  
    const handlePageChange = (pageNumber:number) => {
      setCurrentPage(pageNumber);
    };

  useEffect(()=>{
    async function getData(){
      const coinsTable = await marketCoinsList(currentPage);
      console.log(coinsTable?.response)
      setTopCoins(coinsTable?.response);
      setLoading(false);
    }
    getData();
    
  },[currentPage])

  
  const finalPriceELPX = () => {
    const price1 = parseFloat(Trxprice?.response?.data?.price);
    const price2 = parseFloat(encryptedPrice?.data?.coin_initial_value);
    const finalPrice = (price1*price2).toFixed(4)
    return finalPrice;
  }



  useEffect(()=>{
    // async function fetchTopTenCoins() {
    //   try {
    //     const response = await axios.post("../../api/getTopTen/");
        
    //     if (response?.status !== 200) {
    //       console.log("Error in coin-table.tsx file, in the useEffect fetchTopTenCoins function")
    //       return;
    //     }

    //     console.log(response);
    //     const data = response?.data?.data;
        
    //     setTopCoins(data);
    //   } catch (error: any) {
    //     console.log(error, "This is error in fectchTopTenCoins")
    //     setError(error.message);
    //   }
    // }
    async function NewCoins() {
      const response= await getNewCoins();
      if(response.status==200) {
        setListedCoins(response.data);

      }
      
    }

    NewCoins();
    // fetchTopTenCoins();
    
    
    
  }, []);


  
    
    
    const router = useRouter();
    const handleCryptoClick = (id:any) => {
      // console.log(id, "the id is given!")
      router.push(`/dashboard/${id}`)
    }
    return(
        <>
            <section className={style.coinTable}>
            
                <div className='container'>
                <div className={style.coinTableHead}>
         
                    <div className={style.coinTableHeadInner}>
                        <div className={style.coinTableHeadSingle}>
                            <Link href={'/'} className={`${style.CoinHeadLink} ${pathname=="/"?style.active:""}`}><BiCategory /> All</Link>
                            <Link href={'/cryptocurrency-category'} className={`${style.CoinHeadLink} ${pathname=="/cryptocurrency-category"?style.active:""}`}><TfiMenuAlt /> Categories</Link>
                            {/* <Link href={'#'} className={style.CoinHeadLink}><SlLockOpen /> Token Unlocks</Link> */}
                            <Link href={'/view/non-fungible-tokens-nft'} className={`${style.CoinHeadLink} ${pathname=="/view/non-fungible-tokens-nft"?style.active:""}`}> NFTs</Link>
                        </div> 
                        <div className={`${style.coinTableHeadSingle} d-none d-lg-inline-block` }>
                            <Link href={'/view/meme-token'} className={`${pathname=="/view/meme-token"?style.CoinHeadBtnActive:style.CoinHeadBtn}`}> <Image width={0} height={0} sizes="100vw" style={{ width: '20px', height: 'auto' }} src={'/assets/images/icon/trending2.png'} alt="" className={'img-fluid'} />
                             Memes</Link>
                             <Link href={'/view/simulation-games'} className={`${pathname=="/view/simulation-games"?style.CoinHeadBtnActive:style.CoinHeadBtn}`}> <Image width={0} height={0} sizes="100vw" style={{ width: '20px', height: 'auto' }} src={'/assets/images/icon/trending2.png'} alt="" className={'img-fluid'} />
                             Simulation Games</Link>
                             <Link href={'/view/artificial-intelligence'} className={` ${pathname=="/view/artificial-intelligence"?style.CoinHeadBtnActive:style.CoinHeadBtn}`}> <Image width={0} height={0} sizes="100vw" style={{ width: '20px', height: 'auto' }} src={'/assets/images/icon/trending2.png'} alt="" className={'img-fluid'} />
                             AI</Link>
                             
                        </div>
                        <div className={style.coinTableHeadSingle}>
                            <Link href={'#'} className={style.CoinHeadLink}><VscSettings /> Customize</Link>
                        </div> 
                    </div>
                
                    </div>
                    <div className={`${style.CoinTableList} coin-table` }>
                    <div className='table-responsive'>
                      
                        { loading==true? <TableShimmerUi />:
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
                            topCoins.map((item:any, index:number) => (
                                <tr key={item.id} onClick={(e)=>handleCryptoClick(item.id)}>
                                <td><a href={`/dashboard/${item.id}`}> {index+1+((currentPage-1)*50)}  </a></td>
                                <td ><a href={`/dashboard/${item.id}`}> 
                                  { <Image src={`https://s2.coinmarketcap.com/static/img/coins/64x64/${item?.id}.png`} alt="btc" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/>} 
                                  {item.name}</a></td>
                                <td > <a href={`/dashboard/${item?.id}`}>$ { item.quote? parseFloat(item.quote.USD.price).toFixed(2) : 0} </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.quote?.USD?.percent_change_24h<0?style.down:style.up}><FaCaretDown />{item.quote? parseFloat(item?.quote?.USD?.percent_change_24h).toFixed(4) : 0}</span> </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.quote?.USD?.percent_change_1h<0?style.down:style.up}><FaCaretDown />{item.quote? parseFloat(item?.quote?.USD?.percent_change_1h).toFixed(4) : 0}</span> </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.quote?.USD?.percent_change_7d<0?style.down:style.up}><FaCaretDown /> {item.quote? parseFloat(item?.quote?.USD?.percent_change_7d).toFixed(4) : 0}</span> </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}>$ {item.quote? parseFloat(item?.quote?.USD?.market_cap).toFixed(4) : 0} </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}>$ {item.quote? parseFloat(item?.quote?.USD?.volume_24h).toFixed(4) : 0} <small></small> </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> {parseFloat(item.circulating_supply).toFixed(4)}</a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> {item?.quote?.USD?.percent_change_7d<0? <MyLineChart  />:<MyLineChart2/>}  </a></td>
                                
                                </tr>
                            ))
                            } */}



                            {
                             
                              Array.isArray(topCoins)&&topCoins.map((item:any, index:number) => (
                                  <tr key={item.id} onClick={(e)=>handleCryptoClick(item.id)}>
                                  <td><a href={`/dashboard/${item.id}`}> {index+1+((currentPage-1)*50)}  </a></td>
                                  <td ><a href={`/dashboard/${item.id}`}> 
                                    { <Image src={item?.image} alt="btc" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/>} 
                                    {item.name}</a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}>$ { item?.current_price? parseFloat(item?.current_price).toFixed(2) : "--"} </a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.price_change_percentage_1h_in_currency<0?style.down:style.up}><FaCaretDown />{item?.price_change_percentage_1h_in_currency? parseFloat(item?.price_change_percentage_1h_in_currency).toFixed(4) : "--"}</span> </a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.price_change_percentage_24h_in_currency<0?style.down:style.up}><FaCaretDown />{item.price_change_percentage_24h_in_currency? parseFloat(item?.price_change_percentage_24h_in_currency).toFixed(4) : "--"}</span> </a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.price_change_percentage_7d_in_currency<0?style.down:style.up}><FaCaretDown /> {item.price_change_percentage_7d_in_currency? parseFloat(item?.price_change_percentage_7d_in_currency).toFixed(4) : "--"}</span> </a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}>$ {item.market_cap? (item?.market_cap).toLocaleString('en-US') : "--"} </a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}>$ {item.total_volume? (item?.total_volume).toLocaleString('en-US') : "--"} <small></small> </a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}> {parseFloat(item.circulating_supply).toFixed(4)}</a></td>
                                  <td > <a href={`/dashboard/${item?.id}`}> {<SparklineChart prices={item?.sparkline_in_7d?.price} color={item?.price_change_percentage_7d_in_currency<0?"red":"green"}/>}  </a></td>
                                  
                                  </tr>
                              ))
                            }
                            {
                            
                            currentPage==100 && listedCoins.map((item:any, index:any)=>(
                              
                              <tr key={index}>
                                <td><a href={`/dashboard/${item.id}`}>  {currentPage*50+ index+1}  </a> </td>
                                <td ><a href={`/dashboard/${item.id}`}> 
                                  { <Image src={`${item.logo_link}`} alt="btc" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/>} 
                                  {item.project_name}</a>
                                </td>

                                <td > <a href={`/dashboard/${item?.id}`}>$ {encryptedPrice?.data?.coin_initial_value? finalPriceELPX() :parseFloat(item.launch_price).toFixed(2)} </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.percent_change_24h<0?style.down:style.up}><FaCaretDown />{item.percent_change_24h?parseFloat(item.percent_change_24h).toFixed(4): generateRandom().toFixed(4)}</span> </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> <span className={item?.percent_change_1h<0?style.down:style.up}><FaCaretDown />{item.percent_change_24h? parseFloat(item?.percent_change_1h).toFixed(4) : generateRandom().toFixed(4)}</span> </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> <span className={parseFloat(item?.quote?.USD?.percent_change_7D)<0?style.down:style.up}><FaCaretDown /> {item?.percent_change_7d? parseFloat(item?.percent_change_7d).toFixed(4) : generateRandom().toFixed(4)}</span> </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}>$ {item?.total_supply? parseFloat(item?.total_supply).toFixed(4) : generateRandom().toFixed(4)} </a></td>
                                <td > <a href={`/dashboard/${item?.id}`}>$ {item.quote? item?.quote?.USD?.volume_24h : generateRandom().toFixed(4)} <small></small> </a></td>  
                                <td > <a href={`/dashboard/${item?.id}`}> {item?.circulating_supply?parseFloat(item?.circulating_supply).toFixed(4):"N/A"}</a></td>
                                <td > <a href={`/dashboard/${item?.id}`}> {item?.percent_change_7d<0? <MyLineChart  />:<MyLineChart2/>} </a></td>
                              
                              </tr>
                            ))
                          }
                            </tbody>
                        </table>}
                        </div>
                    </div>
                    <div className={style.coinTableFooter}>
                      <div className='row align-items-center'>
                        <div className='col-lg-6 text-center text-md-start mt-3 mt-md-0 col-md-7'>
                            <p className='mb-0'>Find out how we work by clicking here.   <Link href={'#'}>Read More</Link> </p>
                        </div>
                        <div className='col-lg-6 col-md-5'>
                          <Pagination
                          currentPage={currentPage}
                          totalPages={totalPages}
                          onPageChange={handlePageChange}
                          />
                        </div>
                      </div>
                    </div>
                </div>
            </section>
        </>
    )
} 
