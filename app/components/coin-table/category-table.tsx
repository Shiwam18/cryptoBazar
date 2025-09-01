"use client"
import Link from 'next/link'
import style from './coin-table.module.css'
import { BiCategory } from 'react-icons/bi'
import { TfiMenuAlt } from "react-icons/tfi"
import { SlLockOpen } from 'react-icons/sl'
import Image from 'next/image'
import { VscSettings } from 'react-icons/vsc'
import { FaCaretDown } from 'react-icons/fa'
import { useEffect, useState } from 'react'
import Pagination from '../pagination/pagination'
import { usePathname, useRouter } from 'next/navigation'
import { marketCoinsList } from '@/actions/exchange/coingecko/getMarketData'
import { SparklineChart } from '../chart/SparkLineChart'
import getCategoriesMarketData from '@/actions/exchange/coingecko/getCategoriesList'
import { TableShimmerUi } from '../shimmerUi/TableShimmerUi'




export default function CategoryTable({coinsCategoriesList}:{coinsCategoriesList:any[]}){
    const pathname = usePathname();
  

    const [topCategory, setTopCategory] = useState<any[]>(coinsCategoriesList||[]);
    const [currentPage, setCurrentPage] = useState<number>(1);
    const [currIdx, setCurrIdx] = useState(1)
    const [totalPages, setTotalPages] = useState(5);

  
    const handlePageChange = (pageNumber:number) => {
        
      setTopCategory(coinsCategoriesList.slice(((pageNumber-1)*50), ((pageNumber-1)*50)+50))
      setCurrentPage(pageNumber);
    };

    useEffect(()=>{
      
      handlePageChange(currentPage)
    },[])

  
  



  


  
    
    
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
                      
                        {topCategory?.length<=0?<TableShimmerUi/>:
                        <table className='table'>
                            <thead>
                                <tr>

                               
                                    <th html-width="50px">#</th>
                                    <th html-width="200px">Name</th>
                                    <th html-width="175px">Market Cap</th>
                                    <th html-width="175px">Market Cap Change(24h)</th>
                                    <th html-width="240px">Volume(24h)</th>
                                    
                                    
                                    
                                </tr>
                            </thead>
                            <tbody>
                              


                            {
                              topCategory.map((item:any, index:number) => (
                                  <tr key={item.id} onClick={(e)=>handleCryptoClick(item.id)}>
                                  <td><a href={`/view/${item.id}`}> {index+1+((currentPage-1)*50)}  </a></td>
                                  <td >
                                    <a href={`/view/${item.id}`}> 
                                    {item.name}</a>
                                  </td>
                                  <td > <a href={`/view/${item?.id}`}>$ {item.market_cap? (item?.market_cap).toLocaleString('en-US') : "--"} </a></td>
                                  <td > <a href={`/view/${item?.id}`}> <span className={item?.market_cap_change_24h<0?style.down:style.up}><FaCaretDown />{item?.market_cap_change_24h? Math.abs(item?.market_cap_change_24h).toFixed(4) : "--"}</span> </a></td>
                                  <td > <a href={`/view/${item?.id}`}>$ { item?.volume_24h? parseFloat(item?.volume_24h).toFixed(2) : "--"} </a></td>
                                  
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
                            {/* <p className='mb-0'>Find out how we work by clicking here.   <Link href={'#'}>Read More</Link> </p> */}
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
