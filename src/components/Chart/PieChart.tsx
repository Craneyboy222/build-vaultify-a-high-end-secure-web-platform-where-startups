import React from 'react';
import { Pie } from 'react-chartjs-2';
import 'chart.js/auto';

interface PieChartProps {
  data: { labels: string[]; datasets: { data: number[]; backgroundColor: string[]; }[] };
  options?: any;
}

const PieChart: React.FC<PieChartProps> = ({ data, options }) => {
  return (
    <div role="img" aria-label="Pie Chart" className="w-full h-full">
      <Pie data={data} options={options} />
    </div>
  );
};

export default PieChart;
