import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  LinearScale,
  PointElement,
  CategoryScale,
} from 'chart.js';

ChartJS.register(LineElement, LinearScale, PointElement, CategoryScale);

export const MarketCapChart = ({ prices, color }:{prices:number[], color?:string}) => {
  const data = {
    labels: prices.map((_, i) => i), // dummy labels
    datasets: [
      {
        data: prices,
        borderColor: color?color:'#00c853', // green
        borderWidth: 2,
        tension: 0.4,
        pointRadius: 0.7,
      },
    ],
  };

  const options = {
    responsive: true,
    elements: {
      line: { tension: 0.3 },
      point: { radius: 0.4 },
    },
    plugins: {
      legend: { display: true },
      tooltip: { enabled: true },
    },
    scales: {
      x: { display: true },
      y: { display: true },
    },
  };

  return (
    <div>
      <Line data={data} options={options} />
    </div>
  );
};
