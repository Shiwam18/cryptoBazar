import ComingSoon from '@/app/components/ComingSoon/ComingSoon'
import React from 'react'
import style from '../ranking.module.css'
const page = () => {
  return (
    <>
    
  
    <div className='container'>
        <div className={style.headings}>
            <h1 className='mb-3 mb-lg-4 text-center'>Top Cryptocurrency Derivatives Exchanges
            </h1>
            <p className='text-center'>CryptoCoinsBazar ranks the top cryptocurrency derivatives exchanges using an algorithm based on multiple factors including liquidity and normalized volume.
            </p>
           
        </div>
        
      
    </div>
     <ComingSoon />
     </>
    
  )
}

export default page
