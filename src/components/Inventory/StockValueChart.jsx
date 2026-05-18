import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from 'recharts';

const StockValueChart = ({ timeRange }) => {
  const data = {
    day: [
      { time: '6 AM', value: 2850000 },
      { time: '9 AM', value: 2845000 },
      { time: '12 PM', value: 2832000 },
      { time: '3 PM', value: 2828000 },
      { time: '6 PM', value: 2815000 },
      { time: '9 PM', value: 2809000 },
    ],
    week: [
      { time: 'Mon', value: 2850000 },
      { time: 'Tue', value: 2865000 },
      { time: 'Wed', value: 2842000 },
      { time: 'Thu', value: 2878000 },
      { time: 'Fri', value: 2895000 },
      { time: 'Sat', value: 2882000 },
      { time: 'Sun', value: 2859000 },
    ],
    month: [
      { time: 'Week 1', value: 2850000 },
      { time: 'Week 2', value: 2895000 },
      { time: 'Week 3', value: 2920000 },
      { time: 'Week 4', value: 2885000 },
    ]
  };

  const currentData = data[timeRange] || data.week;

  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={currentData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis 
          tickFormatter={(value) => `₹${(value/1000000).toFixed(1)}M`}
        />
        <Tooltip 
          formatter={(value) => [`₹${value.toLocaleString()}`, 'Stock Value']}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="value"
          stroke="#8884d8"
          strokeWidth={2}
          dot={{ r: 4 }}
          activeDot={{ r: 8 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default StockValueChart;