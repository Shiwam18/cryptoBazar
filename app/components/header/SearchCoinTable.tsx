"use client";
import style from "./header.module.css"
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import addSerachedQuery from "@/actions/searchedCoins/addSearchText";
import { formatAbs, formatMarketCap } from "@/utils/formatMBT";
import { BiSearch } from "react-icons/bi";


const SearchCoinTable = ({recentSearch, cryptoCoinsList, listedCoins, encryptedPrice, finalPriceELPX }: {recentSearch:any[], cryptoCoinsList: any[], listedCoins:any[], encryptedPrice:any, finalPriceELPX:any }) => {
  const [topCoins, setTopCoins] = useState<any[]>(cryptoCoinsList);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const totalPages = 100;

  const handlePageChange = (pageNumber: number) => {
    setCurrentPage(pageNumber);
  };

  

  const router = useRouter();
  const handleCryptoClick = async(id: any) => {

    const addSearch = await addSerachedQuery(id);
    
    // console.log(id, "the id is given!")
    router.push(`/dashboard/${id}`);
  };

  const [searchedText, setSerachedText] = useState("");
  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();

    setSerachedText(e.target.value);
  };

  const searchResult = Array.isArray(cryptoCoinsList)?cryptoCoinsList?.filter((coinList) => {
    if (searchedText === "") return true;

    return (
      coinList?.name.toLowerCase().includes(searchedText.toLocaleLowerCase()) ||
      coinList?.symbol.toLowerCase().includes(searchedText.toLocaleLowerCase())
    );
  }).slice(0, searchedText === "" ? 10 : undefined):[];


  const searchListedCoins = listedCoins?listedCoins?.filter((coinList)=>{
    if(searchedText==="") return true;

    return (
      coinList?.project_name.toLowerCase().includes(searchedText.toLocaleLowerCase())
    )
  }):[]

  console.log("Serach Result : ", searchListedCoins)

  return (
    <div className="container">
      <div className="row">
        <div className="col-1">
          <span className="d-flex justify-content-center align-self-center h-100">
            <span className={style.contentCenter}>
              <BiSearch />
            </span>
          </span>
        </div>
        <div className={`col-10 ${style.serachDiv}`}>
          <input
            type="text"
            placeholder="Search coin, name or symbol"
            className={`w-100 border-0 pt-3 pb-3`}
            value={searchedText}
            onChange={handleSearch}
          />
        </div>
        <div className="col-1">
          <button type="button" className=" w-100 btn-close border-0 pt-3 pb-3 me-sm-5" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>

        <div className="col-md-12 mt-3">
          <div className={`${style.recentSearch}`}>
            <p>
            Recent Searches
            </p>
            <span className={`${style.chipped} d-flex flex-wrap gap-2`}>
              {
                recentSearch?.map((item:any, idx:number)=>(
                  <small key={idx} onClick={()=>handleCryptoClick(item?.name)}>{item?.name=="4"?"ELPX":item?.name}</small>
                ))
              }
            </span>
          </div>
        </div>

        <div className="col-md-12 mt-3">
            <div className={`${style.coinTable} coin-table` }>

            
            <div className="table-responsive overflow-hidden">
                <table className={`table hover-blue ${style.table_ccp}`}  >
                <thead>
                    {/* <tr>
                        <th>Name</th>
                        <th>Price</th>
                        <th>Volume</th>
                    </tr> */}
                </thead>
                <tbody >
                          {
                              
                            searchResult?.map((item:any, index:number) => (
                                <tr key={item.id} onClick={(e)=>handleCryptoClick(item.id)} className={`${style.tableRow}`} style={{borderCollapse:"collapse", width:"100%", borderRadius:"14px"}}>
                                  <td style={{borderBottom:"8px solid #fff", padding:"8px", backgroundColor:"#f0f6ff", borderTopLeftRadius:"8px", borderBottomLeftRadius:"8px"}}>
                                    <div className={style.contentCenter}>
                                      <Image src={item?.image} alt="btc" width={0} height={0} sizes="100vw" style={{ width: 'auto', height: '24px' }} className={`${style.coinIcon} `}/>
                                      <a href={`/dashboard/${item.id}`}> 
                                        <span className="row">
                                          <span className="col-md-12">
                                            <strong>{item?.name}</strong> <small>{ item?.market_cap_rank?`#${item?.market_cap_rank}`:""}</small>
                                          </span>
                                          <span className="col-md-12">
                                            <small className={`text-uppercase ${style.marketData}`} >{item?.symbol?item?.symbol:""}</small>
                                          </span>
                                        </span>
                                        <small className={style.marketDataSmall}>
                                          MCap: ${item?.market_cap?formatMarketCap(item?.market_cap):"--"} Vol: ${item?.total_volume?formatMarketCap(item?.total_volume):"--"}
                                        </small>
                                      </a>
                                      
                                    </div>
                                  </td>

                                  <td style={{borderBottom:"8px solid #fff", padding:"8px", backgroundColor:"#f0f6ff"}}> 
                                    <div className={style.contentCenter}>
                                      <a href={`/dashboard/${item?.id}`}>
                                      <span className="row">
                                        <span className="col-12">
                                          <small className={style.marketData}>
                                            MCap: <strong>${item?.market_cap?formatMarketCap(item?.market_cap):"--"}</strong>
                                          </small>
                                        </span>
                                        <span className="col-12">
                                          <small className={style.marketData}>
                                            Vol: <strong>${item?.total_volume?formatMarketCap(item?.total_volume):"--"}</strong>
                                          </small>
                                        </span>
                                      </span>
                                      </a>
                                    </div>
                                  </td>

                                  <td style={{borderBottom:"8px solid #fff", padding:"8px", backgroundColor:"#f0f6ff", borderTopRightRadius:"8px", borderBottomRightRadius:"8px"}}> 
                                    <div >
                                      <a href={`/dashboard/${item?.id}`}>
                                        <span className="row">
                                          <span className="col-12">
                                            <strong className={style.currentPrice}>${ item?.current_price?item?.current_price : 0}</strong>
                                          </span>
                                          <span className="col-12">
                                           { item?.price_change_percentage_24h_in_currency? <span className={item.price_change_percentage_24h_in_currency<0?"text-danger":"text-success"}>{formatAbs(item.price_change_percentage_24h_in_currency).toFixed(2)}%</span> : 0}
                                          </span>
                                        </span> 
                                      </a>
                                    </div>
                                  </td>
                                
                                
                                </tr>
                            ))
                                  
                          }

                          {
                            
                            searchListedCoins?.map((item:any, index:any)=>(
                              
                              <tr key={item.id} onClick={(e)=>handleCryptoClick(item?.id)} className={style.tableRow} style={{borderCollapse:"collapse", width:"100%", borderRadius:"14px"}}>
                                
                                <td style={{borderBottom:"8px solid #fff", padding:"8px", backgroundColor:"#f0f6ff", borderTopLeftRadius:"8px", borderBottomLeftRadius:"8px"}}>
                                      <a href={`/dashboard/${item.id}`}> 
                                        <div className={style.contentCenter}>
                                          <Image src={`${item.logo_link}`} alt="btc" width={0} height={0} sizes="100vw" style={{ width: '24px', height: 'auto' }} className={style.coinIcon}/>
                                          <span className="row">
                                            <span className="col-12">
                                              <strong>{item.project_name}</strong> <small>{ item?.market_cap_rank?`#${item?.market_cap_rank}`:""}</small>
                                            </span>
                                            <span className="col-12">
                                              <small className={`text-uppercase ${style.marketData}`} >{item?.project_symbol?item?.project_symbol:""}</small>
                                            </span>
                                          </span>
                                        </div>
                                      </a>
                                </td>


                                <td style={{borderBottom:"8px solid #fff", padding:"8px", backgroundColor:"#f0f6ff"}}> 
                                  <div className={style.contentCenter}>
                                    <a href={`/dashboard/${item?.id}`}>
                                    <span className="row">
                                      <span className="col-12">
                                        <small className={style.marketData}>
                                          MCap: <strong>${item?.circulating_supply?formatMarketCap(item?.circulating_supply):"--"}</strong>
                                        </small>
                                      </span>
                                      <span className="col-12">
                                        <small className={style.marketData}>
                                          Vol: <strong>${item?.volume_24h?formatMarketCap(item?.volume_24h):"--"}</strong>
                                        </small>
                                      </span>
                                    </span>
                                    </a>
                                  </div>
                                </td>


                                <td style={{borderBottom:"8px solid #fff", padding:"8px", backgroundColor:"#f0f6ff", borderTopRightRadius:"8px", borderBottomRightRadius:"8px"}}> 
                                  <div >
                                    <a href={`/dashboard/${item?.id}`}>
                                      <span className="row">
                                        <span className="col-12">
                                        <strong className={style.currentPrice}>$ {encryptedPrice?.data?.coin_initial_value? finalPriceELPX() :parseFloat(item.launch_price).toFixed(2)} </strong>
                                        </span>
                                        <span className="col-12">
                                          { item?.price_change_percentage_24h_in_currency? <span className={item.price_change_percentage_24h_in_currency<0?"text-danger":"text-success"}>{formatAbs(item.price_change_percentage_24h_in_currency).toFixed(2)}%</span> : "--"}
                                        </span>
                                      </span> 
                                    </a>
                                  </div>
                                </td> 
                              
                              </tr>
                            ))
                          }
                </tbody>
                </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchCoinTable;
