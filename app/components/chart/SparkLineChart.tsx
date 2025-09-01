import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  LinearScale,
  PointElement,
  CategoryScale,
} from 'chart.js';

ChartJS.register(LineElement, LinearScale, PointElement, CategoryScale);

export const SparklineChart = ({ prices, color }:{prices:number[], color?:string}) => {
  const data = {
    labels: prices.map((_, i) => i), // dummy labels
    datasets: [
      {
        data: prices,
        borderColor: color?color:'#00c853', // green
        borderWidth: 1,
        tension: 0.3,
        pointRadius: 0,
      },
    ],
  };

  const options = {
    responsive: true,
    elements: {
      line: { tension: 0.3 },
      point: { radius: 0 },
    },
    plugins: {
      legend: { display: false },
      tooltip: { enabled: false },
    },
    scales: {
      x: { display: false },
      y: { display: false },
    },
  };

  return (
    <div>
      <Line data={data} options={options} />
    </div>
  );
};
