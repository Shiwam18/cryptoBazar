"use client"
import React, { useEffect, useState } from 'react';
import { Doughnut } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';
import { getFearGreedIndex } from '@/actions/exchange/fearGreedIndex/getFearGeedIndex';

interface DoughnutChartProps {
  data: ChartData<'doughnut'>;
  options: ChartOptions<'doughnut'>;
}

const DoughnutChart: React.FC<DoughnutChartProps> = ({ data, options }) => {
  const [randomValue, setRandomValue] = useState<number>(0)
  const [myfeargreed, setMyFearGreed] = useState<any>(null)
  const generateRandom = () => {
    const random = Math.floor(Math.random() * (90 - 20 + 1)) + 20;
    setRandomValue(random);
  }
  useEffect(()=>{
    generateRandom();
  },[])

  useEffect(()=>{
    getFearGreedIndex().then((response)=>setMyFearGreed(response?.res))
  },[])

  
  
  return (
          <>

            <div className="donat-chart">
              <Doughnut data={data} options={options} />
              <span className='donat-chart-text'>
                {myfeargreed?myfeargreed?.data?.value:randomValue}
                <small>{ myfeargreed?myfeargreed?.data?.value_classification:randomValue<50?"Fear":"Greed"}</small>
              </span>
            </div>
          </>
  
) 
  
};

export default DoughnutChart;