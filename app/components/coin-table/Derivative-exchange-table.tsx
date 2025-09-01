"use client"
import style from "./coin-table.module.css"
import { useEffect, useState } from "react"
import Image from "next/image";
import Pagination from "../pagination/pagination";
import { SparklineChart } from "../chart/SparkLineChart";
import { useRouter } from "next/navigation";
import { TableShimmerUi } from "../shimmerUi/TableShimmerUi";
import { LiaExternalLinkSquareAltSolid } from "react-icons/lia";
import getDervativeList from "@/actions/exchange/derivative/getDerivativeDtls";

export default function DerivativeExchange ({ex_list}:{ex_list:any[]}) {
    const [List, setList] = useState<any[]>(ex_list || []);
    const totalPages = 2;
    const [currentPage, setCurrentPage] = useState<number>(1);
    const router = useRouter();

    const handleClick = (id:string) => {
        router.push(`/ranking/derivatives/${id}`);
    }

    useEffect(()=>{
        getDervativeList(currentPage, 30).then((res)=>{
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
                                    <th html-width="132px">Perpetual pairs</th>
                                    <th html-width="120px">Future pairs</th>
                                    <th html-width="120px">Open Interest(Btc)</th>
                                    <th html-width="120px">24h Volume(Btc)</th>
                                    <th html-width="180px">Year Established</th>
                                    <th >Last 7 Days</th>
                                                                        
                                </tr>
                            </thead>
                            <tbody>
                            
                          {
                            Array.isArray(List)&&List?.map((item:any, index:number) => (
                                <tr key={item?.id} onClick={()=>handleClick(item?.id)}>
                                    <td>{((currentPage-1)*30)+(index+1)}</td>
                                    <td>
                                        <a href={`${item?.url}`} target="_blank">
                                            <Image src={item?.image} alt="image" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/> 
                                        </a>
                                        {item?.name} 
                                        <a href={item?.url}>
                                            <LiaExternalLinkSquareAltSolid />
                                        </a>
                                    </td>
                                    <td>{item?.number_of_perpetual_pairs}</td>
                                    <td>{item?.number_of_futures_pairs}</td>
                                    <td>{item?.open_interest_btc}</td>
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