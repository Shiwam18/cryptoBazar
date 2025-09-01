"use client"
import style from "./header.module.css";
import Image from "next/image";
import { CiSearch } from "react-icons/ci";
import HeaderTop from "./header-top";
import spotIcon from "../../../public/assets/images/icon/MenuSpotIcon.svg"
import MenuDerivativesIcon from "../../../public/assets/images/icon/MenuDerivativesIcon.svg"
import { usePathname } from "next/navigation";
import Modal from "../Modal/Modal";
import SearchCoinTable from "./SearchCoinTable";
import { useEffect, useState } from "react";
import Trx2Dollar from "@/actions/getTrx2Dollar";
import { getNewCoins } from "@/actions/getFormdata";


export default function Header({recentSearch, cryptoCoinsList, encryptedPrice}:{recentSearch:any[], cryptoCoinsList:any, encryptedPrice:any}) {
  const pathname = usePathname();


  const [topCoins, setTopCoins] = useState(null)
  const [Trxprice, setTrxPrice] = useState<any>();
  const [listedCoins,setListedCoins] = useState<any>([]);
  

  const finalPriceELPX = () => {
    const price1 = parseFloat(Trxprice?.response?.data?.price);
    const price2 = parseFloat(encryptedPrice?.data?.coin_initial_value);
    const finalPrice = (price1*price2).toFixed(4)
    return finalPrice;
  }

  useEffect(()=>{
      Trx2Dollar().then((res)=>setTrxPrice(res));
      
  }, [])

  useEffect(()=>{
    async function NewCoins() {
      const response= await getNewCoins();
      if(response.status==200) {
        setListedCoins(response.data);

      }
      
    }
  
    NewCoins();
  },[])

  

  return (
    <>
      <header className={style.header}>
        <HeaderTop />
        <div className={style.headerBottom}>
          <nav className="navbar navbar-expand-xl ">
            <div className="container-fluid">
              <a className="navbar-brand" href="/">
                <Image
                  width={0}
                  height={0}
                  sizes="100vw"
                  style={{ width: "100%", height: "auto" }}
                  src="/assets/images/logo.png"
                  alt=""
                  className="img-fluid"
                />
              </a>

              <div
                className="collapse navbar-collapse"
                id="navbarSupportedContent"
              >
                <ul className="navbar-nav ms-5">
                  <li className="nav-item">
                    <a className={`nav-link ${pathname=='/'?"active":""}`} href="/">
                      Cryptocurrencies
                    </a>
                  </li>
                  <li className="nav-item">
                    <div className={`nav-link ${pathname=='/ranking'?"active":pathname=='/ranking'?"active":pathname=='/ranking/dex'?"active":""}`}>
                      <div className="dropdown">
                        <div className="dropdown-toggle" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                          Exchanges
                        </div>

                        <ul className={`dropdown-menu ${style.dropdownMenu}`} aria-labelledby="dropdownMenuLink">
                          <span className={style.spotCentralized}>Centralized Exchanges</span>
                          <li><a className="dropdown-item" href="/ranking"><Image className="me-3" src={spotIcon} alt="h" width={0} height={0} />Spot</a></li>
                          <li><a className="dropdown-item" href="/ranking/derivatives"><Image className="me-3" src={MenuDerivativesIcon} alt="h" width={0} height={0} />Derivatives</a></li>
                          <span className={style.spotCentralized}>Decentralized Exchanges</span>
                          <li><a className="dropdown-item" href="/ranking/dex?type=spot"><Image className="me-3" src={spotIcon} alt="h" width={0} height={0} />Spot</a></li>
                          <li><a className="dropdown-item" href="/ranking/dex?type=derivatives"><Image className="me-3" src={MenuDerivativesIcon} alt="h" width={0} height={0} />Derivatives</a></li>
                        </ul>
                      </div>
                    </div>
                  </li>



                  {/* <li className="nav-item">
                    <a className={`nav-link ${pathname=='/products'?"active":""}`} href="/products">
                      Products
                    </a>
                  </li> */}
                  <li className="nav-item">
                    <a className={`nav-link ${pathname=='/api-docs'?"active":""}`} href="/api-docs">
                      API
                    </a>
                  </li>
                  {/* <li className="nav-item">
                    <a className={`nav-link ${pathname=='/portfolio'?"active":""}`} href="/portfolio">
                      Portfolio
                    </a>
                  </li> */}
                  {/* <li className="nav-item">
                    <a className={`nav-link ${pathname=='/learn'?"active":""}`} href="/learn">
                      Learn
                    </a>
                  </li> */}
                  <li className="nav-item d-md-none">
                    <div className={`nav-link ${pathname=='/'?"active":""}`} >
                    <div className="dropdown">
                        <div className="dropdown-toggle" role="button" id="dropdownMenuLink" data-bs-toggle="dropdown" aria-expanded="false">
                        Get listed
                        </div>
                        <ul className={`dropdown-menu ${style.dropdownMenu}`} aria-labelledby="dropdownMenuLink">
                    <li>
                        <a className="dropdown-item" href="/cryptocurrency">
                            Crptocurrency
                        </a>
                        </li>
                        <li>
                        <a className="dropdown-item" href="/exchange">
                        Exhange
                        </a>
                        </li>
                    </ul>
                    </div>
                    </div>
                    
                  </li>

                </ul>
              </div>

              <div className={style.headerWishlist}>
                {/* <Link href={"#"}>
                  {" "}
                  <CiStar /> Watchlist
                </Link> */}
              </div>
              <div className={`border-0 bg-transparent ${style.HeaderSearch}`} data-bs-toggle="modal" data-bs-target="#exampleModal">
                <CiSearch />
                <input type="search" placeholder="Search" />
                <button >/</button>
              </div>

              <Modal headerText="" children={<SearchCoinTable recentSearch={recentSearch} cryptoCoinsList = {cryptoCoinsList} listedCoins={listedCoins} encryptedPrice={encryptedPrice} finalPriceELPX={finalPriceELPX} />} id="exampleModal" />

              
              
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon" />
              </button>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
