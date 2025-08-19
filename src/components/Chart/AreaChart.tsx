import React from 'react';
import { Line } from 'react-chartjs-2';
import 'chart.js/auto';

interface AreaChartProps {
  data: { labels: string[]; datasets: { label: string; data: number[]; fill: boolean; backgroundColor: string; borderColor: string; }[] };
  options?: any;
}

const AreaChart: React.FC<AreaChartProps> = ({ data, options }) => {
  const areaOptions = {
    ...options,
    scales: {
      x: { beginAtZero: true },
      y: { beginAtZero: true }
    },
    plugins: {
      legend: {
        display: true,
        position: 'top'
      },
      tooltip: {
        mode: 'index',
        intersect: false
      }
    }
  };

  return (
    <div role="img" aria-label="Area Chart" className="w-full h-full">
      <Line data={data} options={areaOptions} />
    </div>
  );
};

export default AreaChart;
