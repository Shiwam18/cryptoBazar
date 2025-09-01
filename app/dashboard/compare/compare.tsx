
import Link from 'next/link';
import style from './compare.module.css'

import Image from 'next/image'
import { IoMdArrowDropdown, IoMdArrowDropup } from 'react-icons/io';

const Compare = ({finalData, newCoinData, cg_response}:{finalData:any, newCoinData:any, cg_response:any}) => {
    const data = [
        {
            id: 1,
            time:'1H',
            change:cg_response?.market_data?.price_change_percentage_1h_in_currency?.usd.toFixed(4),
            

        },
        {
            id: 2,
            time:'24H',
            change:cg_response?.market_data?.price_change_percentage_24h.toFixed(4),

        },
        {
            id: 3,
            time:'7D',
            change:cg_response?.market_data?.price_change_percentage_7d.toFixed(4),

        },
        {
            id: 4,
            time:'14D',
            change:cg_response?.market_data?.price_change_percentage_14d.toFixed(4),

        },
        {
            id: 5,
            time:'30D',
            change:cg_response?.market_data?.price_change_percentage_30d.toFixed(4),

        },
        {
            id: 6,
            time:'1Y',
            change:cg_response?.market_data?.price_change_percentage_1y.toFixed(4),
        }

    ]
    return (
        <>
            {/* <div className={style.compareHead}>
                <select
                    className={`${style.compareDropdown} form-select mt-3`}
                    id="inputGroupSelect04"
                    aria-label="Example select with button addon"
                >
                    <option >10 more</option>
                    <option value={1}>20 more</option>
                    <option value={2}>30 more</option>
                    <option value={3}>40 more</option>
                </select>
                <span>Need more data?   <Link href='#'>Explore our API</Link> </span>
            </div> */}
            <div className={style.compareList}>
            {
              data.map((data) => (
<div key={data.id} className={style.compareListSingle}>
                    <div className={style.compareListSingleHead}>
                        <span>{data.time}</span>
                    </div>
                    <div className={style.compareListSingleBody}>
                        <span className={data?.change<0?style.down:style.up}>{<IoMdArrowDropdown    />} {data?.change?Math.abs(data.change):"--"} %</span>
                    </div>
                </div>
              ))
}
                
                {/* <div className={style.compareListSingle}>
                    <div className={style.compareListSingleHead}>
                        <span>24H</span>
                    </div>
                    <div className={style.compareListSingleBody}>
                        <span className={`${finalData[0]?.quote?.USD?.percent_change_24h>0 ? style.up : style.down}`}>{finalData[0]?.quote?.USD?.percent_change_24h>0?<IoMdArrowDropup/>:<IoMdArrowDropdown />} {finalData[0]?.quote?.USD?.percent_change_24h}%</span>
                    </div>
                </div>
                <div className={style.compareListSingle}>
                    <div className={style.compareListSingleHead}>
                        <span>7D</span>
                    </div>
                    <div className={style.compareListSingleBody}>
                        <span className={`${finalData[0]?.quote?.USD?.percent_change_7d>0?style.up:style.down}`}>{finalData[0]?.quote?.USD?.percent_change_7d>0?<IoMdArrowDropup/>:<IoMdArrowDropdown />} {finalData[0]?.quote?.USD?.percent_change_7d}%</span>
                    </div>
                </div>
                <div className={style.compareListSingle}>
                    <div className={style.compareListSingleHead}>
                        <span>30D</span>
                    </div>
                    <div className={style.compareListSingleBody}>
                        <span className={`${finalData[0]?.quote?.USD?.percent_change_30d>0?style.up:style.down}`}>{finalData[0]?.quote?.USD?.percent_change_30d>0?<IoMdArrowDropup/>:<IoMdArrowDropdown />} {finalData[0]?.quote?.USD?.percent_change_30d}%</span>
                    </div>
                </div>
                <div className={style.compareListSingle}>
                    <div className={style.compareListSingleHead}>
                        <span>60D</span>
                    </div>
                    <div className={style.compareListSingleBody}>
                        <span className={`${finalData[0]?.quote?.USD?.percent_change_60d>0?style.up:style.down}`}>{finalData[0]?.quote?.USD?.percent_change_60d>0?<IoMdArrowDropup/>:<IoMdArrowDropdown />} {finalData[0]?.quote?.USD?.percent_change_60d}%</span>
                    </div>
                </div>
                <div className={style.compareListSingle}>
                    <div className={style.compareListSingleHead}>
                        <span>90D</span>
                    </div>
                    <div className={style.compareListSingleBody}>
                        <span className={`${finalData[0]?.quote?.USD?.percent_change_90d>0?style.up:style.down}`}>{finalData[0]?.quote?.USD?.percent_change_90d>0?<IoMdArrowDropup/>:<IoMdArrowDropdown />} {finalData[0]?.quote?.USD?.percent_change_90d}%</span>
                    </div>
                </div> */}
            </div>
        </>

    )
}
export default Compare;