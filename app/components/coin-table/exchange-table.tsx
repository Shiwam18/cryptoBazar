"use client"
import style from "./coin-table.module.css"
import { useEffect, useState } from "react"
import Image from "next/image";
import Pagination from "../pagination/pagination";
import { getSpotExchange } from "@/actions/exchange/spot/getSpotExchange";
import { SparklineChart } from "../chart/SparkLineChart";
import { useRouter } from "next/navigation";
import { TableShimmerUi } from "../shimmerUi/TableShimmerUi";

export default function ExchangeTable ({ex_list}:{ex_list:any[]}) {
    const [List, setList] = useState<any[]>(ex_list || []);
    const totalPages = 9;
    const [currentPage, setCurrentPage] = useState<number>(1);
    const router = useRouter();

    const handleClick = (id:string) => {
        router.push(`/ranking/exchanges/${id}`);
    }

    useEffect(()=>{
        getSpotExchange(currentPage).then((res)=>{
            setList(res?.response);
        }
        ).catch((error)=>{
            console.log(error,"the error in the useEffect")
        })
    },[currentPage])
    const handlePageChange = (pageNumber:number) => {
        setCurrentPage(pageNumber);
    };
    
    return (
        <>
           <div className={`${style.CoinTableList} coin-table` }>
                    <div className='table-responsive'>
                        {List?.length==0?<TableShimmerUi/>:
                        <table className='table'>
                            <thead>
                                <tr>
                                    <th html-width="50px">#</th>
                                    <th html-width="200px">Exchange</th>
                                    <th html-width="132px">Trust score</th>
                                    <th html-width="120px">24h Volume (Normalized)</th>
                                    <th html-width="120px">24h Volume</th>
                                    <th html-width="180px">Year Established</th>
                                    <th >Last 7 Days</th>
                                                                        
                                </tr>
                            </thead>
                            <tbody>
                            
                          {
                            Array.isArray(List)&&List?.map((item:any, index:number) => (
                                <tr key={item?.id} onClick={()=>handleClick(item?.id)}>
                                <td>{((currentPage-1)*30)+(index+1)}</td>
                                <td><a href={`${item?.url}`} target="_blank"><Image src={item?.image} alt="image" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/> </a>{item?.name}</td>
                                <td>{item?.trust_score}/10</td>
                                <td>{item?.trade_volume_24h_btc_normalized}</td>
                                <td>{item?.trade_volume_24h_btc}</td>
                                <td>{item?.year_established}</td>
                                <td>{<SparklineChart prices={item?.volume_7d} color="#6188FF" />}</td>
                                </tr>
                            ))
                            }
                            </tbody>
                        </table>}
                        
                        </div>
                        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange}/>
                    </div>

        </>
    )
}