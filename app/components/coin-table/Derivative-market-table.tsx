"use client"
import React, { useEffect, useState } from 'react'
import style from "./coin-table.module.css"
import Pagination from "../pagination/pagination";
import { useParams } from 'next/navigation';
import { LiaExternalLinkSquareAltSolid } from 'react-icons/lia';

export const DerivativeMarketPairs = ({marketPairs}:{marketPairs:any[]}) => {

    const params = useParams();

    const [tickers, setTickersData] = useState(marketPairs || [])

    const [currentPage, setCurrentPage] = useState(1);

    const handlePageChange = (pageNumber:number) => {

        setCurrentPage(pageNumber);
    };

    const totalPages = Math.ceil(marketPairs?.length / 30);

    useEffect(()=>{
        setTickersData(()=>{
            return marketPairs?.slice((currentPage-1)*30, currentPage*30)   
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
                            <th html-width="120px">24h% Change</th>
                            <th html-width="180px">Open Interest (USD) </th>
                            <th html-width="180px">24h Volume (USD)</th>
                            <th>Updated at</th>                          
                        </tr>
                    </thead>
                    <tbody>
                    
                    {
                    Array.isArray(tickers) && tickers?.map((item:any, index:number) => (
                        <tr key={index} >
                            <td>{((currentPage-1)*30)+(index+1)}</td>
                            <td>{item?.base}/{item?.target} <a href={item.trade_url} target="_blank" rel="noopener noreferrer"><LiaExternalLinkSquareAltSolid /></a></td>
                            <td>$ {parseFloat(item?.converted_last?.usd).toLocaleString('en-US')}</td>
                            <td>
                                <span className={item?.h24_percentage_change<0?'text-danger':'text-success'}>
                                    {item?.h24_percentage_change<0?"▼":"▲"}
                                    {item?.h24_percentage_change<0?"":"+"}
                                    {Math.abs(item?.h24_percentage_change).toFixed(2)}%
                                </span>
                            </td>
                            <td>
                                {item?.open_interest_usd.toLocaleString('en-US')}
                            </td>
                            <td>$ {item?.h24_volume.toLocaleString('en-US')}</td>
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

