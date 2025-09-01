"use client"
import React from 'react';
import { Doughnut } from 'react-chartjs-2';

const DoughnutChart = ({ data }:{data:any}) => {
  return (
    <div>
      <Doughnut data={data} />
    </div>
  );
};

export default DoughnutChart;