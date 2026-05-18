import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';

const StockMovementChart = ({ timeRange }) => {
  const data = {
    day: [
      { time: '6 AM', incoming: 45, outgoing: 30 },
      { time: '9 AM', incoming: 120, outgoing: 85 },
      { time: '12 PM', incoming: 280, outgoing: 210 },
      { time: '3 PM', incoming: 190, outgoing: 165 },
      { time: '6 PM', incoming: 150, outgoing: 140 },
      { time: '9 PM', incoming: 60, outgoing: 45 },
    ],
    week: [
      { time: 'Mon', incoming: 850, outgoing: 720 },
      { time: 'Tue', incoming: 920, outgoing: 780 },
      { time: 'Wed', incoming: 880, outgoing: 810 },
      { time: 'Thu', incoming: 950, outgoing: 840 },
      { time: 'Fri', incoming: 1100, outgoing: 980 },
      { time: 'Sat', incoming: 1250, outgoing: 1120 },
      { time: 'Sun', incoming: 780, outgoing: 690 },
    ],
    month: [
      { time: 'Week 1', incoming: 5800, outgoing: 5200 },
      { time: 'Week 2', incoming: 6200, outgoing: 5800 },
      { time: 'Week 3', incoming: 6500, outgoing: 6100 },
      { time: 'Week 4', incoming: 7100, outgoing: 6800 },
    ]
  };

  const currentData = data[timeRange] || data.week;

  return (
    <ResponsiveContainer width="100%" height={350}>
      <AreaChart data={currentData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Legend />
        <Area 
          type="monotone" 
          dataKey="incoming" 
          stackId="1"
          stroke="#82ca9d" 
          fill="#82ca9d" 
          name="Stock In"
        />
        <Area 
          type="monotone" 
          dataKey="outgoing" 
          stackId="2"
          stroke="#8884d8" 
          fill="#8884d8" 
          name="Stock Out"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
};

export default StockMovementChart;