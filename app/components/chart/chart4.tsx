"use client"
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import 'chart.js/auto'; // Important: ensure you import the necessary Chart.js components
import { ChartData, ChartOptions } from 'chart.js';

// Dynamic import of Line component from react-chartjs-2 with SSR disabled
const Line = dynamic(() => import('react-chartjs-2').then(mod => mod.Line), {
    ssr: false
});

const Utils = {
    CHART_COLORS: {
        red: 'rgb(255, 99, 132)',
        blue: 'rgb(54, 162, 235)'
    }
};

interface Point {
    x: number;
    y: number;
}

const MyLineChart4 = () => {
    const [data, setData] = useState<Point[]>([]);
    

    useEffect(() => {
        const generatedData: Point[] = [];
        
        let prev2 = 100;

        for (let i = 0; i < 1000; i++) {
            
            generatedData.push({ x: i, y: prev2 });
            prev2 =5 - (Math.random() * 1000);
            
        }

        setData(generatedData);
    }, []);

    const chartData: ChartData<'line', Point[]> = {
        datasets: [
            {
                borderColor: Utils.CHART_COLORS.red,
                borderWidth: 1,
                pointRadius: 0,
                data: data,
            },
            
        ]
    };

    const options: ChartOptions<'line'> = {
        interaction: {
            intersect: false
        },
        plugins: {
            legend: {
                display: true
            }
        },
        scales: {
            x: {
                type: 'linear',
                display: true,
                grid: {
                  display: true
                }
            },
            y: {
              type: 'linear',
              display: true,
              grid: {
                display :true
              }
            }
        },
        maintainAspectRatio: true,
        responsive: true,

    };

    return (
        <div className='dashboard-chart'>
            <Line data={chartData} options={options} height={0} />
        </div>
    );
};

export default MyLineChart4;