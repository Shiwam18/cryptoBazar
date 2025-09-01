import Banner from '@/app/components/banner/banner'
import CoinTableByCat from '@/app/components/coin-table/coin-table-cat'
import React from 'react'

const page = async({params}:{params:{id:string}}) => {
    const id = params.id
  return (
    <>
    <Banner />
    <CoinTableByCat categoryId={id} />
    </>
  )
}

export default page
