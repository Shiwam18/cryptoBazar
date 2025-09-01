import React from 'react'
import ComingSoon from '../components/ComingSoon/ComingSoon'
import style from './api-docs.module.css'
const page = () => {
  return (
    <>
    
    <section className={style.headings}>
    <div className='container'>
        <div className='headings'>
            <h1 className='d-flex justify-content-center'>
                The Ultimate Cryptocurrency API From the Industry Authority
            </h1>
            <p className='d-flex justify-content-center'>
            Get the most comprehensive cryptocurrency and DEX data, trusted by everyone from individual developers to the largest finance and crypto institutions.
            </p>
        </div>
   
    </div>
    </section>
       <ComingSoon />
       
       </>
  )
}

export default page
