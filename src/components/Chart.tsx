import React from 'react';
import { Line } from 'react-chartjs-2';
import { ChartData, ChartOptions } from 'chart.js';

type ChartProps = {
  data: ChartData;
  options?: ChartOptions;
  className?: string;
};

const ChartComponent: React.FC<ChartProps> = ({ data, options, className }) => {
  return (
    <div className={className} aria-label="chart">
      <Line data={data} options={options} />
    </div>
  );
};

export default ChartComponent;
