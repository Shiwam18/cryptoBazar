"use client"
import styles from './SpotCoinsDetails.module.css'
import Image from "next/image";
import DoughnutChart from "../chart/Doughnut";
import ExchangeCoinTable from '../exchangeCoin-table/exchangeCoin-table';
import { IoIosLink } from "react-icons/io";
import { SiHomebridge } from "react-icons/si";
import { IoChatbubblesOutline } from "react-icons/io5";
import { TfiTwitter } from "react-icons/tfi";
import { LuPen } from "react-icons/lu";
import { CgFileDocument } from "react-icons/cg";
import { Doughnut } from 'react-chartjs-2';
import { useState } from 'react';
import MarketPairs from '../coin-table/Market-Pair-table';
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
export default function SpotCoinsDetails({ex_dtls}:{ex_dtls:any}){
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
                        <div> <span><SiHomebridge /> <a href="#">Fees</a></span></div>
                        <div> <span><IoChatbubblesOutline /> <a href="#">Chat</a></span></div>
                        <div> <span><TfiTwitter /> <a href="#">@{ex_dtls?.twitter_handle}</a></span></div>
                    </div>
                    <div className={`${styles.list} mt-3 mb-3`}>
                        <div className={styles.listBottom}>
                            <span>Do you work for Binance</span>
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
                            <h3>${(ex_dtls?.trade_volume_24h_btc.toFixed(0)*97000.096).toLocaleString('en-US')}</h3>
                            <span>{ex_dtls?.trade_volume_24h_btc.toFixed(0)} BTC</span>
                        </div>
                        <div className="col-md-6 col-sm-12">
                            <span>Total Volume Normalized</span>
                            <h3>${(ex_dtls?.trade_volume_24h_btc_normalized.toFixed(0)*97000.096).toLocaleString('en-US')}</h3>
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
                            {/* <h5>Who Are the Binance Founders?</h5>
                            The global company was co-founded in China by Changpeng Zhao and Yi He. A Chinese-Canadian developer and business executive, Changpeng Zhao, who goes by CZ, is the company's CEO. He studied at McGill University Montreal and had a successful track record as an entrepreneur. His past experiences include Head of Bloomberg Tradebook Futures Research & Development team, founder of Fusion Systems and Head of Technology at Blockchain.com.

                            Yi He is CMO at Binance and Head at Binance Labs, the company’s venture capital arm. Yi was previously Vice President at a leading mobile video tech company, Yixia Technology, and co-founder of digital asset exchange OKCoin.

                            <h5>When Did Binance Launch?</h5>
                            Binance was launched in June 2017, and within 180 days grew into the largest cryptocurrency exchange in the world.

                            <h5>Binance Restricted Countries</h5>
                            Under the Binance Terms of Use, restricted locations include the United States, Singapore and Ontario (Canada). However, some countries have restricted usage or features might be limited due to regulatory reasons, including but not limited to, China, Malaysia, Japan, UK and Thailand. Futures and derivatives products are also not available in Germany, Italy and The Netherlands. In September 2019, a separate dedicated platform for US clients, Binance.US, was launched.

                            <h5>How Much Are Binance Fees?</h5>
                            The platform is user-friendly and one of the cheapest with a huge selection of transaction types and an advanced set of trading tools for experienced investors. It charges based on a tiered system, from regular users to VIP 9. For regular users, a 0.10% maker taker fee is charged for spot trading. In July 2022, Binance announced zero-fee trading for BTC spot trading pairs, and in August for ETH/BUSD pair.

                            <h5>Is It Possible To Use Leverage or Margin Trading on Binance?</h5>
                            Traders can borrow funds and participate in margin trading on Binance Margin, which allows trading cryptocurrencies with up to 10X leverage. Users can also use derivatives products such as Binance Futures, settled in USDT, BUSD or other cryptocurrencies and Binance Options to leverage on their trades. */}
                            <p>
                                {/* Binance is the world&rsquo;s largest crypto exchange by trading volume, with $76 billion daily trading volume on Binance exchange as of August 2022, and 90 million customers worldwide. The platform has established itself as a trusted member of the crypto space, where users can buy, sell and store their digital assets, as well as access over 350 cryptocurrencies listed and thousands of trading pairs. The Binance ecosystem now comprises of Binance Exchange, Labs, Launchpad, Info, Academy, Research, Trust Wallet, Charity, NFT and more. */}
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

            {/* <div className="row">
                <div className="col-md-8 col-sm-12">
                    <h3>Financial reserves</h3>
                    <ExchangeCoinTable encryptedPrice={null} />
                </div>
                <div className="col-md-4 col-sm-12">
                    
                    <div className={styles.Doughnut}>
                        <div className={styles.DoughnutTextTop}>Token Allocation</div>
                        <DoughnutChart data={data} />
                        
                    </div>
                    <div className={styles.disclaimer}>
                        Disclaimer: <br />

                        All information and data relating to the holdings in the third-party wallet addresses are based on public third party information. CoinMarketCap does not confirm or verify the accuracy or timeliness of such information and data.
                        <br /><br />
                        CryptoCoinsBazar shall have no responsibility or liability for this public third party information and data. CoinMarketCap shall have no duty to review, confirm, verify or otherwise perform any inquiry or investigation as to the completeness, accuracy, sufficiency, integrity, reliability or timeliness of any such information or data provided.
                    </div>

                    
                    
                    
                </div>
            </div> */}
            <div className='row'>
                <div className='col-md-12'>
                    <div className="col-md-8 col-sm-12">
                        <h3>Market Pairs</h3>
                    </div>
                    <MarketPairs />
                </div>
            </div>
        </div>
    )
}