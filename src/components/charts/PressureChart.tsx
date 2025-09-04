'use client';

import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { ChartDataPoint } from '@/types/weather';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface PressureChartProps {
  data: ChartDataPoint[];
  title?: string;
}

export const PressureChart = ({ data, title = '시간별 기압 변화' }: PressureChartProps) => {
  const chartData = {
    labels: data.map(item => item.time),
    datasets: [
      {
        label: '기압 (hPa)',
        data: data.map(item => item.pressure),
        borderColor: 'rgb(168, 85, 247)',
        backgroundColor: 'rgba(168, 85, 247, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: title,
      },
    },
    scales: {
      y: {
        beginAtZero: false,
        title: {
          display: true,
          text: '기압 (hPa)',
        },
      },
      x: {
        title: {
          display: true,
          text: '시간',
        },
      },
    },
  };

  return <Line data={chartData} options={options} />;
};