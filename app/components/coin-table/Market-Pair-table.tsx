"use client"
import React, { useEffect, useState } from 'react'
import style from "./coin-table.module.css"
import Pagination from "../pagination/pagination";
import { getSpotMarketPairs } from '@/actions/exchange/spot/getSpotMarket'
import { useParams } from 'next/navigation';

const MarketPairs = () => {

    const params = useParams();

    const [tickers, setTickersData] = useState([])

    const [currentPage, setCurrentPage] = useState(1);

    const handlePageChange = (pageNumber:number) => {

        setCurrentPage(pageNumber);
    };

    const totalPages = 5;

    useEffect(()=>{
        getSpotMarketPairs(!params.id?"":params.id.toString(), currentPage).then((res)=>{
            res?.status==200?setTickersData(res?.response):setTickersData([])
        }).catch((error)=>{
            console.log(error)
        })
        
    },[currentPage, params?.id])
  return (
    <>
        <div className={`${style.CoinTableList} coin-table` }>
            <div className='table-responsive'>
                <table className='table'>
                    <thead>
                        <tr>
                            <th html-width="50px">#</th>
                            {/* <th html-width="200px">Currency</th> */}
                            <th html-width="132px">Pair</th>
                            <th html-width="120px">Price (USD)</th>
                            <th html-width="120px">+2% depth(USD)</th>
                            <th html-width="180px">-2% depth(USD)</th>
                            <th html-width="180px">Volume (USD)</th>
                            <th>Updated at</th>                          
                        </tr>
                    </thead>
                    <tbody>
                    
                    {
                    Array.isArray(tickers) && tickers?.map((item:any, index:number) => (
                        <tr key={index} >
                            <td>{((currentPage-1)*30)+(index+1)}</td>
                            <td>{item?.base}/{item?.target}</td>
                            <td>{item?.converted_last?.usd.toLocaleString('en-US')}</td>
                            <td>{item?.cost_to_move_up_usd.toLocaleString('en-US')}</td>
                            <td>{item?.cost_to_move_down_usd.toLocaleString('en-US')}</td>
                            <td>{item?.converted_volume?.usd.toLocaleString('en-US')}</td>
                            <td>Recently</td>
                        </tr>
                    ))
                    }
                    </tbody>
                </table>
                
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={handlePageChange}/>
        </div>

    </>
  )
}

export default MarketPairs
