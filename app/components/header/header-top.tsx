"use client"
import { FaCaretDown, FaCaretUp } from 'react-icons/fa'
import style from './header-top.module.css'
import Link from 'next/link'
import { BsFuelPump } from 'react-icons/bs'
import Image from 'next/image'
import LoginSignUp from '../login-signup/login-signup'
import { signOut, useSession } from 'next-auth/react'
import { useRouter } from 'next/navigation'
import Email from 'next-auth/providers/email'
import { useEffect, useState } from 'react'
import { getGlobalMetrics } from '@/actions/global-metrics/getGlobalMetrics'

export default function HeaderTop(){
    const session = useSession();
    const router= useRouter();
    const logOut = () => {
        signOut();
    }
    const handleProfile = () => {
        router.push(`/profile?id=${session.data?.user?.email}`)
    }

    
    

    const [globalMetrics, setGlobalMetrics] = useState<any>(null);

    useEffect(()=>{
        getGlobalMetrics().then((response)=>{
            setGlobalMetrics(response?.res)})
    },[])

    return(
        <>
        <div className={style.headerTop}>
            <div className='container-fluid'>
                <div className={style.headerTopInner}>
                    <div className={`${style.headerTopLeft} d-none d-md-inline` }>
                        <ul className={style.headerInfoList}>
                            <li>Cryptos: <Link href={'#'}>{globalMetrics?Number(globalMetrics?.data?.total_crypto_dex_currencies/1000000).toFixed(2):"Loading..."}M+ </Link></li>
                            <li>Exchanges: <Link href={'#'}>{globalMetrics?globalMetrics?.data?.active_exchanges:"Loading..."}</Link></li>
                            <li>Market Cap:  
                                <Link href={'#'}>${globalMetrics?Number(globalMetrics?.data?.stablecoin_market_cap/100000000000).toFixed(2):"Loading"}T</Link>
                            </li>
                            <li>24h Vol: 
                                <Link href={'#'}>{Number(globalMetrics?.data?.stablecoin_volume_24h/1000000000).toFixed(3)}B</Link> 
                                <span className={globalMetrics?.data?.stablecoin_24h_percentage_change<0?style.down:style.up}>{globalMetrics?.data?.stablecoin_24h_percentage_change>0?<FaCaretDown />:<FaCaretUp/>} {globalMetrics?globalMetrics?.data?.stablecoin_24h_percentage_change.toFixed(2):"Loading..."}%</span> 
                            </li>
                            <li>Dominance:  
                                <Link href={'#'}>BTC: {globalMetrics?globalMetrics?.data?.btc_dominance.toFixed(2):"Loading..."}% ETH: {globalMetrics?.data?.eth_dominance.toFixed(2)}%</Link>
                            </li>
                            {/* <li><BsFuelPump /> ETH Gas:   <Link href={'#'}> 13 Gwei</Link></li> */}
                        </ul>
                    </div>
                    <div className={style.headerRight}>
                    <div className={`${style.languageDropdown} dropdown`}>
                    {/* <button
                        className="dropdown-toggle"
                        type="button"
                        id="dropdownMenuButton1"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                        English
                    </button> */}
                    {/* <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
                        <li>
                        <a className="dropdown-item" href="#">
                        Hindi
                        </a>
                        </li>
                        <li>
                        <a className="dropdown-item" href="#">
                        English 2
                        </a>
                        </li>
                        <li>
                        <a className="dropdown-item" href="#">
                        English 3
                        </a>
                        </li>
                        <li>
                        <a className="dropdown-item" href="#">
                        English 3
                        </a>
                        </li>
                        <li>
                        <a className="dropdown-item" href="#">
                        English 3
                        </a>
                        </li>
                        <li>
                        <a className="dropdown-item" href="#">
                        English 3
                        </a>
                        </li><li>
                        <a className="dropdown-item" href="#">
                        English 3
                        </a>
                        </li>
                    </ul> */}
                    </div>
                    <div className={`${style.languageDropdown} dropdown`}>
                    <button
                        className="dropdown-toggle"
                        type="button"
                        id="dropdownMenuButton1"
                        data-bs-toggle="dropdown"
                        aria-expanded="false"
                    >
                       {/* <Image  width={0} height={0}  sizes="100vw" style={{ width: '15px', height: '15px' }}  src="/assets/images/icon/bitcoin.png" alt="" className="img-fluid" />  */}
                       Get listed
                    </button>
                    <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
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
                        {/* <li>
                        <a className="dropdown-item" href="#">
                        Page Updates
                        </a>
                        </li> */}
                    </ul>
                    </div>
                    <div className={`${style.headerButtons}`}>
                        {!session.data? <div className=' d-flex w-100 text-center justify-content-center'>
                        <Link href={'#'} className={`${style.headerBtn} btn theme-btn`} data-bs-toggle="modal" data-bs-target="#LoginSignUp">
                            <span>Login</span>
                        </Link>
                        <Link href={'#'} className={`${style.headerBtn} btn theme-btn border-btn`} data-bs-toggle="modal" data-bs-target="#LoginSignUp">
                            <span>Sign up</span>
                        </Link>
                        <LoginSignUp/></div>:<div className=' d-flex w-100 text-center justify-content-center'> 
                        <Link href={'#'} className={`${style.headerBtn} btn theme-btn border-btn`} onClick={logOut}>
                            <span>Log out</span>
                        </Link>
                        <button className={`${style.headerBtn} btn theme-btn border-btn`} onClick={handleProfile}>
                            <span>Profile</span>
                        </button></div>}
                    </div>

                    </div>
                </div>
            </div>
        </div>
        </>
    )
}