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
import { usePathname, useRouter } from 'next/navigation'
import { marketCoinsListByCat } from '@/actions/exchange/coingecko/getMarketData'
import { SparklineChart } from '../chart/SparkLineChart'
import { TableShimmerUi } from '../shimmerUi/TableShimmerUi'




export default function CoinTableByCat({categoryId}:{categoryId:string}){

  
    const pathname =  usePathname();
    const [topCoins, setTopCoins] = useState<any>([]);
  

 

    const [loading, setLoading] = useState(true);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [totalPages, setTotalPages] = useState(10);
  
    const handlePageChange = (pageNumber:number) => {
      setCurrentPage(pageNumber);
    };


    useEffect(()=>{
        async function getData(){
          setLoading(true);
          const coinsTable = await marketCoinsListByCat(currentPage, categoryId);
          setTopCoins(coinsTable?.response);
          setTotalPages(15)
          setLoading(false);
        }
        getData();
    },[currentPage])
    
    
    const router = useRouter();
    const handleCryptoClick = (id:any) => {
      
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
                      
                        {loading==true?<TableShimmerUi/>:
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


                            {
                              topCoins.map((item:any, index:number) => (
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
