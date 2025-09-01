import { FaGithub, FaReddit, FaRegBookmark, FaTwitter } from 'react-icons/fa'
import style from './sidebar.module.css'
import { AiOutlinePlus } from 'react-icons/ai'
import { GrPieChart } from 'react-icons/gr'
import Image from 'next/image'
import { IoMdArrowDropdown } from 'react-icons/io'
import { ChangeEvent, useEffect, useState } from 'react'
import getCoinPrice from '@/actions/getCoinPrice'
import { useSession } from 'next-auth/react'
import Trx2Dollar from '@/actions/getTrx2Dollar'
import { BsCopy } from 'react-icons/bs'
import { MdOutlineArrowOutward } from 'react-icons/md'
import { useParams } from 'next/navigation'
import toast from 'react-hot-toast'
import { formatDate } from '@/utils/getDate'
import { FaXTwitter } from 'react-icons/fa6'
const DashboardSidebar = ({finalData, newCoinData, encryptedPrice, cg_response}:{finalData:any, newCoinData:any, encryptedPrice:any, cg_response:any}) => {
    // console.log(finalData," the final data", finalData[0])
    const params = useParams()
    const session = useSession();
    const sesssionId = session?.data?.user?.email?session?.data?.user?.email:"abc";
    const accKey="123hjY456";
    const [coinPrice, setCoinPrice] = useState<any>()
    const [Trxprice, setTrxPrice] = useState<any>();
    
    const History = [
        {
            id: 1,
            time:'24H Range',
            price:`$${cg_response?.market_data?.low_24h.usd?cg_response?.market_data?.low_24h.usd:"--"} – $${cg_response?.market_data?.high_24h.usd?cg_response?.market_data?.high_24h.usd:"--"}`,
            move:''

        },
        {
            id: 2,
            time:'7D Range',
            price:`$${cg_response?.market_data?.sparkline_7d?.price? Math.max(...cg_response?.market_data?.sparkline_7d?.price).toFixed(3):"--"} – $${cg_response?.market_data?.sparkline_7d?.price? Math.min(...cg_response?.market_data?.sparkline_7d?.price).toFixed(3):"--"}`,
            move:''

        },
        {
            id: 3,
            time:'All-Time High',
            price:`$${cg_response?.market_data?.ath?.usd?cg_response?.market_data?.ath?.usd:"--"}`,
            change:`${cg_response?.market_data?.ath_change_percentage?.usd?Math.abs(cg_response?.market_data?.ath_change_percentage?.usd):"--"}%`,
            timeline: cg_response?.market_data?.ath_date?.usd?formatDate(cg_response?.market_data?.ath_date?.usd):"No Date present",
            move: cg_response?.market_data?.ath_change_percentage?.usd<0?"down":"up"

        },
        {
            id: 4,
            time:'All-Time Low',
            price:`$${cg_response?.market_data?.atl?.usd?cg_response?.market_data?.atl?.usd:"--"}`,
            change:`${cg_response?.market_data?.atl_change_percentage?.usd?Math.abs(cg_response?.market_data?.atl_change_percentage?.usd):"--"}%`,
            timeline: cg_response?.market_data?.atl_date?.usd?formatDate(cg_response?.market_data?.atl_date?.usd):"No Date Present",
            move: cg_response?.market_data?.atl_change_percentage?.usd<0?"down":"up"

        },
    
    ]


    // for converter units declaration
    const oneUnitValue = (newCoinData?.status==200?1.7:cg_response?.market_data?.current_price?.usd)
    const [units, setUnits] = useState(1);
    const [finalCoinPrice, setFinalCoinPrice] = useState<number>(oneUnitValue);
    const handlValueChange =(e:ChangeEvent<HTMLInputElement>)=>{
        const val = e.target.valueAsNumber;
        setUnits(val);
        setFinalCoinPrice(val*oneUnitValue);
    }
    // converter declaration ends here

    const getRandomValues =  () => {
        return (Math.random()*3).toFixed(4);
    }

    useEffect(()=>{
        
        async function coin_Price(){ 
            return await getCoinPrice(sesssionId, accKey);
        }

        coin_Price().then((res)=>{
            setCoinPrice(res.data);
        })

        

    }, [])
    useEffect(()=>{
        Trx2Dollar().then((res)=>setTrxPrice(res));
        
    }, [])
    
      
      const finalPriceELPX = () => {
        const price1 = parseFloat(Trxprice?.response?.data?.price);
        const price2 = parseFloat(encryptedPrice?.data?.coin_initial_value);
        const finalPrice = (price1*price2).toFixed(4)
        return finalPrice;
      }

      const handleCopy = async()=>{
        const textToCopy = cg_response?.id ? String(cg_response?.id) : "";
        navigator.clipboard.writeText(textToCopy);
        toast.success("Text copied")

      } 
      const handleCopyContractAddress = async()=>{
        const textToCopy = cg_response?.platforms ? Object.values(cg_response?.platforms).join(", ") : "";
        navigator.clipboard.writeText(textToCopy);
        toast.success("Text copied")
      }
    


    return(
    <>
        <div className={style.dashboardSidebar}>
            <div className={style.dashboardSidebarSingle}>
                <div className={style.dashboardSidebarSingleHead}>
                    <span className={style.walletLogo}>
                    {/* <FaEthereum /> */}
                    { <Image src={newCoinData?.data?.logo_link?newCoinData?.data?.logo_link:cg_response?.image?.small} alt="" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/>} 
                    
                    </span>
                    <span className={`${style.walletName} me-auto ms-2`}>{newCoinData?.data?.project_symbol?newCoinData?.data?.project_symbol:cg_response?.name?cg_response?.name:"--"} <small>{newCoinData?.data?.project_symbol?newCoinData?.data?.project_symbol:cg_response?.symbol?cg_response?.symbol.toUpperCase():"--"}</small></span>
                    <span className={style.walletBatch}>
                    <FaRegBookmark />
                    </span>
                </div>
                <div >
                    <span className={style.walletBalance}>{coinPrice?.coin_initial_value && newCoinData.data?.project_symbol=="ELPX"?finalPriceELPX():newCoinData?.data?.launch_price?parseFloat(newCoinData?.data?.launch_price).toFixed(2):cg_response?.market_data?.current_price?.usd?parseFloat(cg_response?.market_data?.current_price?.usd).toFixed(2):"--"} USD<small className={`${cg_response?.market_data?.price_change_percentage_1h_in_currency?.usd<0?style.down:style.up}  ms-auto`}><IoMdArrowDropdown /> {cg_response?.market_data?.price_change_percentage_1h_in_currency?.usd? cg_response?.market_data?.price_change_percentage_1h_in_currency?.usd:"--"} (1H)</small> </span>
                </div>
                <button className={style.sidebarbtn}><span><FaRegBookmark />  Add to Watchlist	</span>				<AiOutlinePlus /></button>
                <button className={style.sidebarbtn}><span><GrPieChart />  Add to Watchlist</span>					<AiOutlinePlus /></button>
            </div>
            <div className={style.dashboardSidebarSingle}>
            
                <ul className={style.marketInfo}>
                    <li>
                        <span>Market Cap</span>
                        <span><small className={`${style.marketInfoMove} ${cg_response?.market_data?.market_cap_change_percentage_24h>0? style.up:style.down} ms-auto`}>{cg_response?.market_data?.market_cap_change_percentage_24h>0?<IoMdArrowDropdown />:<IoMdArrowDropdown/>} {cg_response?.market_data?.total_volume?.usd?cg_response?.market_data?.market_cap_change_percentage_24h:getRandomValues()}% </small>
                        {parseInt(cg_response.market_data?.market_cap_change_24h?(cg_response.market_data?.market_cap_change_24h):newCoinData?.data?.total_supply?newCoinData?.data?.total_supply:"0")} USD</span>
                    </li>
                    <li>
                    <div className={`${style.progress} progress`} style={{ height: 7 }}>
                    <div
                        className={`${style.progressBar} progress-bar`}
                        role="progressbar"
                        style={{ width: `${cg_response?.market_cap_rank?cg_response?.market_cap_rank:0}%` }}
                        aria-valuenow={25}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    />
                    </div>
                    <span className={style.rank}>#{cg_response?.market_cap_rank}</span>

                    </li>
                    <li>
                        <span>Volume (24h)</span>
                        <span>
                            {/* <small className={`${style.marketInfoMove} ${cg_response?.market_data?.total_volume?.usd>0? style.up:style.down} ms-auto`}>{cg_response?.market_data?.total_volume?.usd>0?<IoMdArrowDropdown />:<IoMdArrowDropdown/>} {cg_response?.market_data?.total_volume?.usd?cg_response?.market_data?.total_volume?.usd:"--"} </small>  */}
                            {parseInt(cg_response?.market_data?.total_volume?.usd?cg_response?.market_data?.total_volume?.usd:getRandomValues())} USD
                        </span>
                    </li>
                    <li>
                    <div className={`${style.progress} progress`} style={{ height: 7 }}>
                    <div
                        className={`${style.progressBar} progress-bar`}
                        role="progressbar"
                        style={{ width: `${cg_response?.market_cap_rank}%` }}
                        aria-valuenow={25}
                        aria-valuemin={0}
                        aria-valuemax={100}
                    />
                    </div>
                    <span className={style.rank}>#{cg_response?.market_cap_rank}</span>

                    </li>
                    <li>
                        <span>Volume/Market cap (24h)</span>
                        <span>{(cg_response?.market_data?.market_cap_fdv_ratio?cg_response?.market_data?.market_cap_fdv_ratio:getRandomValues())}</span>
                    </li>
                    <li>
                        <span>Circulating supply</span>
                        <span>{cg_response?.market_data?.circulating_supply?cg_response?.market_data?.circulating_supply.toLocaleString('en-US'):getRandomValues()} USD</span>
                    </li>
                    <li>
                        <span>Total supply</span>
                        <span>{cg_response?.market_data?.total_supply?cg_response?.market_data?.total_supply.toLocaleString('en-US'):getRandomValues()} USD</span>
                    </li>
                    <li>
                        <span>Max. supply</span>
                        <span> {cg_response?.market_data?.max_supply?cg_response?.market_data?.max_supply.toLocaleString('en-US'):getRandomValues()} </span>
                    </li>
                    <li>
                        <span>Fully diluted market cap</span>
                        <span>{cg_response?.market_data?.fully_diluted_valuation?.usd.toLocaleString('en-US')} USD</span>
                    </li>
                </ul>
                <div className={style.historyBody}>
                    <ul>
                        {History.map((data) => (
                        <li key={data.id}>
                            <span>{data.time}</span>
                            <span className={style.price}>
                            {data.price}{" "}
                            <small className={data.move === "down" ? style.down : style.up}>
                                {" "}
                                {data.move === "" ? <></> : <IoMdArrowDropdown />}{" "}
                                {data.change}
                            </small>
                            </span>
                            <span className={`${style.timeline} w-100 text-end`}>
                            {data.timeline}
                            </span>
                        </li>
                        ))}
                    </ul>
                </div>

                <div className={style.converter}>
                    <span>{newCoinData?.status==200?newCoinData?.data?.project_name:cg_response?.symbol?cg_response?.symbol.toUpperCase():params.id} to USD converter</span>
                    <div className={`row ${style.convertContainer}`}>
                        <span className='col-3'>
                            {newCoinData?.status==200?newCoinData?.data?.project_name:cg_response?.symbol?cg_response?.symbol.toUpperCase():params.id} 
                        </span>
                        <input className='col-9 border-0' type="number" value={units} onChange={(e)=>handlValueChange(e)} />
                        <span className='col-3'>USD</span>
                        <span className="col-9 text-end">
                            <strong>$ {finalCoinPrice?finalCoinPrice:"--"}</strong>
                        </span>
                    </div>
                </div>
            </div>
            <div className={style.dashboardSidebarSingle}>
                <div className={style.dashboardSidebarSingleHead}>
                
                    <span className={style.walletName}>Info</span>
                
                </div>
                <ul className={style.marketInfo}>
                    <li>
                        <span>Website</span>
                        <span className='d-flex flex-wrap justify-content-end'>
                            <span className={`${style.infoSingleBg}`}>{<a href={cg_response?.links?.homepage?cg_response?.links?.homepage[0]:`#`} target="_blank" rel="noopener noreferrer">{cg_response?.name?cg_response?.name:params.id} <MdOutlineArrowOutward/> </a>} </span>
                            <span className={style.infoSingleBg}>{<a href={cg_response?.links?.whitepaper?cg_response?.links?.whitepaper:`#`} target="_blank" rel="noopener noreferrer">Whitepaper <MdOutlineArrowOutward/></a>}</span>
                        </span>
                    </li>
                    {/* <li>
                        <span>Explorers</span>
                        <span className={style.infoSingleBg}>
                        <select
                            className="form-select"
                            id="inputGroupSelect04"
                            aria-label="Example select with button addon"
                            >
                            <option >Etherscan</option>
                            <option value={1}>Etherscan 2</option>
                            <option value={2}>Etherscan 3</option>
                            <option value={3}>Etherscan 4</option>
                            </select>
                        </span>
                    </li> */}
                    {/* <li>
                        <span>Wallets</span>
                        <span className={style.infoSingleBg}>
                        <select
                            className="form-select"
                            id="inputGroupSelect04"
                            aria-label="Example select with button addon"
                            >
                            <option >Ledger</option>
                            <option value={1}>Ledger 2</option>
                            <option value={2}>Ledger 3</option>
                            <option value={3}>Ledger 4</option>
                            </select>

                        </span>
                    </li> */}
                    <li>
                        <span>Socials</span>
                        <span>
                            <span className={style.infoSingleBg}> <a href={cg_response?.links?.subreddit_url?cg_response?.links?.subreddit_url:"#"} target="_blank" rel="noopener noreferrer"><FaReddit/><MdOutlineArrowOutward/></a></span>
                            <span className={style.infoSingleBg}> <a href={cg_response?.links?.twitter_screen_name?`https://x.com/${cg_response?.links?.twitter_screen_name}`:"#"} target="_blank" rel="noopener noreferrer"><FaXTwitter/><MdOutlineArrowOutward/></a></span>
                            <span className={style.infoSingleBg}> <a href={cg_response?.links?.repos_url?.github[0]?cg_response?.links?.repos_url?.github[0]:`#`} target="_blank" rel="noopener noreferrer"> <FaGithub /> <MdOutlineArrowOutward/></a></span>
                           
                            
                        </span>
                    </li>

                    
                    <li>
                        <span>API ID</span>
                        <span className={style.infoSingleBg}>{cg_response?.id} <BsCopy style={{cursor:"pointer"}} onClick={handleCopy} /> </span>
                    </li>
                    <li>
                        <span>Contract address</span>
                        <span className={`${style.infoSingleBg} ${style.ellipsis}`} style={{maxWidth:"200px"}}> <BsCopy style={{cursor:"pointer"}} onClick={handleCopyContractAddress} />{cg_response?.platforms?Object.values(cg_response?.platforms):"--"} </span>
                    </li>
                    <li className='d-flex'>
                        <span className="w-100 mb-3">Explorers</span>
                        <span className={`${style.infoSingleBg} mt-3 mt-xl-0`}>
                        <select
                            className="form-select"
                            id="inputGroupSelect05"
                            aria-label="Example select with button addon"
                            onChange={(e:ChangeEvent<HTMLSelectElement>)=>window.open(e.target.value, "_blank")}
                            defaultValue={cg_response?.links?.blockchain_site?.[0] || ""}
                            >
                            
                            {
                                Array.isArray(cg_response?.links?.blockchain_site) && cg_response?.links?.blockchain_site?.map((item:string, idx:number)=>(
                                    <option key={item} value={item}>{item}</option>
                                ))
                            }
                        </select>
                        </span>

                    </li>
                    <li className='d-flex'>
                        <span className='w-100 mb-3'>Categories</span>
                        
                        
                        <span className={`${style.infoSingleBg} mt-3 mt-xl-0`}>
                        <select
                            className="form-select"
                            id="inputGroupSelect04"
                            aria-label="Example select with button addon"
                            >Ethereum
                            {
                                Array.isArray(cg_response?.categories) && cg_response?.categories?.map((item:string, idx:number)=>(
                                    <option key={item} value={item}>{item}</option>
                                ))
                            }
                        </select>

                        </span>
                    </li>
                    <li>
                        <span>UCCBID</span>
                        <span className={style.infoSingleBg}>{cg_response?.market_cap_rank} <BsCopy style={{cursor:"pointer"}} onClick={handleCopy} /> </span>
                    </li>
                


                </ul>
            </div>
        </div>
    </>
    )
}
export default DashboardSidebar;