"use client"
import styles from './SpotCoinsDetails.module.css'
import Image from "next/image";
import { IoIosLink } from "react-icons/io";
import { LuPen } from "react-icons/lu";
import { CgFileDocument } from "react-icons/cg";
import { useState } from 'react';
import MarketPairs from '../coin-table/Market-Pair-table';
import { DerivativeMarketPairs } from '../coin-table/Derivative-market-table';
const data = {
    labels: ['BTC', 'ETH', 'TRX', 'SOL'],
    datasets: [
      {
        label: '',
        data: [300, 50, 100, 40],
        backgroundColor: [
          'rgb(255, 99, 132)',
          'rgb(54, 162, 235)',
          'rgb(255, 205, 86)',
          'rgb(75, 192, 192)'
        ],
        hoverOffset: 4
      }
    ]
};
export default function DerivativesDtls({ex_dtls}:{ex_dtls:any}){
    const [readMore, setReadMore] = useState<boolean>(false);
    return (
        <div className={styles.parent}>
            <div className="row mt-5">
                <div className="col-md-4 col-sm-12 ">
                    <div className='d-flex'>
                        <Image src={ex_dtls?.image} alt="CryptoPlatform" width={50} height={50} />
                        <h3 className="mt-2 ms-2">{ex_dtls?.name}</h3>
                    </div>
                    <div className={styles.list}>
                        <div> <span><IoIosLink /> <a href={ex_dtls?.url}>{ex_dtls?.url}</a></span></div>
                        {/* <div> <span><SiHomebridge /> <a href="#">Fees</a></span></div>
                        <div> <span><IoChatbubblesOutline /> <a href="#">Chat</a></span></div>
                        <div> <span><TfiTwitter /> <a href="#">@{ex_dtls?.twitter_handle}</a></span></div> */}
                    </div>
                    <div className={`${styles.list} mt-3 mb-3`}>
                        <div className={styles.listBottom}>
                            <span>Do you work for {ex_dtls?.name}</span>
                            <div className='d-flex justify-content-center'>
                                <div><a href="#"> <LuPen /> Update Exchange info </a></div>
                                <div><a href="#"> <CgFileDocument /> Submit Reserve Data </a></div>
                            </div>
                            
                        </div>
                    </div>


                </div>
                <div className="col-md-8 col-sm-12 ">
                    <div className="row">
                        <div className={`col-md-6 col-sm-12 ${styles.spotTrading}`}>
                            <span>Spot Trading Volume(24h)</span>
                            <h3> $ {ex_dtls?.trade_volume_24h_btc?(parseFloat(ex_dtls?.trade_volume_24h_btc)*97000.096).toLocaleString('en-US'):0} </h3>
                            <span>{parseFloat(ex_dtls?.trade_volume_24h_btc).toLocaleString('en-US')} BTC</span>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <span>Open Interest BTC</span>
                            <h3>${ex_dtls?.open_interest_btc?(ex_dtls?.open_interest_btc?.toFixed(0)*97000.096).toLocaleString('en-US'):0}</h3>
                            <span>{ex_dtls?.number_of_perpetual_pairs?ex_dtls?.number_of_perpetual_pairs:0} perpetual pairs</span>
                        </div>
                    </div>
                    <div className="row pt-5">
                        <div className="col-12">
                            <h3>About {ex_dtls?.name}</h3>
                            <div>
                                <div>
                                    <h5>What Is {ex_dtls?.name}?</h5>
                                    
                                </div>
                            </div>
                        </div>
                    <div className="collapse" id="collapseExample">
                        <div className='pb-5'>
                            <p>
                                {ex_dtls?.description}
                            </p>
                        </div>
                    </div>
                    
                        
                    <button className={`btn ${styles.collapseReadMore}`} type="button" data-bs-toggle="collapse" data-bs-target="#collapseExample" aria-expanded="false" aria-controls="collapseExample" >
                        Read More
                    </button>
                    </div>
                </div>
            </div>
            <div className='row'>
                <div className='col-md-12'>
                    <div className="col-md-8 col-sm-12">
                        <h3>Market Pairs</h3>
                    </div>
                    <DerivativeMarketPairs marketPairs={ex_dtls?.tickers}/>
                </div>
            </div>
        </div>
    )
}