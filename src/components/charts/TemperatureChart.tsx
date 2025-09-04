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

interface TemperatureChartProps {
  data: ChartDataPoint[];
  title?: string;
}

export const TemperatureChart = ({ data, title = '시간별 온도 변화' }: TemperatureChartProps) => {
  const chartData = {
    labels: data.map(item => item.time),
    datasets: [
      {
        label: '온도 (°C)',
        data: data.map(item => item.temperature),
        borderColor: 'rgb(59, 130, 246)',
        backgroundColor: 'rgba(59, 130, 246, 0.1)',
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
          text: '온도 (°C)',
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