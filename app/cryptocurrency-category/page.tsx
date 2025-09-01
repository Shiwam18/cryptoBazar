import React from 'react'
import CategoryTable from '../components/coin-table/category-table'
import getCategoriesMarketData from '@/actions/exchange/coingecko/getCategoriesList'

const page = async() => {

    const categoryList = await getCategoriesMarketData();

  return (
    <div className='container'>
      <div className='mx-3 my-5'>
        <h3>
        Cryptocurrency Sectors by 24h Price Change
        </h3>
        <p>
        We have created an index for each cryptocurrency category. Categories are ranked by 24h price change. Click on a crypto category name to see the constituent parts of the index and their recent price performance.
        </p>
      </div>

      <CategoryTable coinsCategoriesList={categoryList.response} />
    </div>
  )
}

export default page
