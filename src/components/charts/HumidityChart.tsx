'use client';

import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { ChartDataPoint } from '@/types/weather';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface HumidityChartProps {
  data: ChartDataPoint[];
  title?: string;
}

export const HumidityChart = ({ data, title = '시간별 습도 변화' }: HumidityChartProps) => {
  const chartData = {
    labels: data.map(item => item.time),
    datasets: [
      {
        label: '습도 (%)',
        data: data.map(item => item.humidity),
        backgroundColor: 'rgba(34, 197, 94, 0.6)',
        borderColor: 'rgb(34, 197, 94)',
        borderWidth: 1,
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
        beginAtZero: true,
        max: 100,
        title: {
          display: true,
          text: '습도 (%)',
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

  return <Bar data={chartData} options={options} />;
};