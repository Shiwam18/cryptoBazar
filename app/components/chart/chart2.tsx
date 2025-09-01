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
        green: 'rgb(121, 234, 134)'
    }
};

interface Point {
    x: number;
    y: number;
}

const MyLineChart2 = () => {
    const [data, setData] = useState<Point[]>([]);

    useEffect(() => {
        const generatedData: Point[] = [];
        const generatedData2: Point[] = [];
        let prev = 100;
        let prev2 = 10;

        for (let i = 0; i < 100; i++) {
            prev = 5 - Math.random() * 100;
            generatedData.push({ x: i, y: prev2 });
            prev2 = 5 - Math.random() * 100;
            generatedData2.push({ x: i, y: prev2 });
        }

        setData(generatedData);
    }, []);

    const chartData: ChartData<'line', Point[]> = {
        datasets: [
            {
                borderColor: Utils.CHART_COLORS.green,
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
                display: false
            }
        },
        scales: {
            x: {
                type: 'linear',
                display: false,
                grid: {
                  display: false
                }
            },
            y: {
              type: 'linear',
              display: false,
              grid: {
                display :false
              }
            }
        },
        maintainAspectRatio: true,
        responsive: true,

    };

    return (
        <div className={'chart-line'}>
            <Line data={chartData} options={options} height={80} />
        </div>
    );
};

export default MyLineChart2;