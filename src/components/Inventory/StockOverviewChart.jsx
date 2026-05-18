import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line,
  ComposedChart
} from 'recharts';

const StockOverviewChart = ({ timeRange }) => {
  // Sample data - replace with API data
  const data = {
    day: [
      { name: 'Prasad', stock: 450, threshold: 200, reorder: 100 },
      { name: 'Flowers', stock: 380, threshold: 150, reorder: 80 },
      { name: 'Oil/Ghee', stock: 220, threshold: 100, reorder: 50 },
      { name: 'Incense', stock: 180, threshold: 80, reorder: 40 },
      { name: 'Clothes', stock: 320, threshold: 120, reorder: 60 },
      { name: 'Books', stock: 150, threshold: 60, reorder: 30 },
    ],
    week: [
      { name: 'Prasad', stock: 2850, threshold: 1400, reorder: 700 },
      { name: 'Flowers', stock: 2650, threshold: 1050, reorder: 560 },
      { name: 'Oil/Ghee', stock: 1540, threshold: 700, reorder: 350 },
      { name: 'Incense', stock: 1260, threshold: 560, reorder: 280 },
      { name: 'Clothes', stock: 2240, threshold: 840, reorder: 420 },
      { name: 'Books', stock: 1050, threshold: 420, reorder: 210 },
    ],
    month: [
      { name: 'Prasad', stock: 11400, threshold: 5600, reorder: 2800 },
      { name: 'Flowers', stock: 10600, threshold: 4200, reorder: 2240 },
      { name: 'Oil/Ghee', stock: 6160, threshold: 2800, reorder: 1400 },
      { name: 'Incense', stock: 5040, threshold: 2240, reorder: 1120 },
      { name: 'Clothes', stock: 8960, threshold: 3360, reorder: 1680 },
      { name: 'Books', stock: 4200, threshold: 1680, reorder: 840 },
    ]
  };

  const currentData = data[timeRange] || data.week;

  return (
    <ResponsiveContainer width="100%" height={350}>
      <ComposedChart data={currentData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Bar dataKey="stock" fill="#8884d8" name="Current Stock" />
        <Bar dataKey="threshold" fill="#82ca9d" name="Threshold" />
        <Line type="monotone" dataKey="reorder" stroke="#ff7300" name="Reorder Level" />
      </ComposedChart>
    </ResponsiveContainer>
  );
};

export default StockOverviewChart;