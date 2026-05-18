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

const DonationTrendsChart = ({ timeRange }) => {
  const data = {
    today: [
      { time: '6 AM', online: 15000, offline: 8000, total: 23000 },
      { time: '9 AM', online: 28000, offline: 15000, total: 43000 },
      { time: '12 PM', online: 42000, offline: 25000, total: 67000 },
      { time: '3 PM', online: 35000, offline: 20000, total: 55000 },
      { time: '6 PM', online: 22000, offline: 12000, total: 34000 },
      { time: '9 PM', online: 8000, offline: 4000, total: 12000 },
    ],
    week: [
      { time: 'Mon', online: 185000, offline: 95000, total: 280000 },
      { time: 'Tue', online: 165000, offline: 88000, total: 253000 },
      { time: 'Wed', online: 178000, offline: 92000, total: 270000 },
      { time: 'Thu', online: 192000, offline: 105000, total: 297000 },
      { time: 'Fri', online: 215000, offline: 118000, total: 333000 },
      { time: 'Sat', online: 285000, offline: 152000, total: 437000 },
      { time: 'Sun', online: 245000, offline: 138000, total: 383000 },
    ],
    month: [
      { time: 'Week 1', online: 720000, offline: 380000, total: 1100000 },
      { time: 'Week 2', online: 785000, offline: 415000, total: 1200000 },
      { time: 'Week 3', online: 845000, offline: 455000, total: 1300000 },
      { time: 'Week 4', online: 910000, offline: 490000, total: 1400000 },
    ],
    quarter: [
      { time: 'Month 1', online: 2950000, offline: 1550000, total: 4500000 },
      { time: 'Month 2', online: 3120000, offline: 1680000, total: 4800000 },
      { time: 'Month 3', online: 3350000, offline: 1750000, total: 5100000 },
    ],
    year: [
      { time: 'Jan', online: 2850000, offline: 1450000, total: 4300000 },
      { time: 'Feb', online: 2920000, offline: 1580000, total: 4500000 },
      { time: 'Mar', online: 3250000, offline: 1750000, total: 5000000 },
      { time: 'Apr', online: 2980000, offline: 1620000, total: 4600000 },
      { time: 'May', online: 2750000, offline: 1480000, total: 4230000 },
      { time: 'Jun', online: 2680000, offline: 1420000, total: 4100000 },
      { time: 'Jul', online: 2850000, offline: 1550000, total: 4400000 },
      { time: 'Aug', online: 3420000, offline: 1850000, total: 5270000 },
      { time: 'Sep', online: 3580000, offline: 1920000, total: 5500000 },
      { time: 'Oct', online: 3850000, offline: 2150000, total: 6000000 },
      { time: 'Nov', online: 3650000, offline: 1980000, total: 5630000 },
      { time: 'Dec', online: 4250000, offline: 2350000, total: 6600000 },
    ]
  };

  const currentData = data[timeRange] || data.month;

  const formatYAxis = (value) => {
    if (value >= 1000000) return `₹${(value / 1000000).toFixed(1)}M`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(0)}K`;
    return `₹${value}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Donation Trends
      </h3>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={currentData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis tickFormatter={formatYAxis} />
          <Tooltip 
            formatter={(value) => [`₹${value.toLocaleString()}`, '']}
            labelFormatter={(label) => `Time: ${label}`}
          />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="online" 
            stackId="1"
            stroke="#8884d8" 
            fill="#8884d8" 
            name="Online Donations"
          />
          <Area 
            type="monotone" 
            dataKey="offline" 
            stackId="1"
            stroke="#82ca9d" 
            fill="#82ca9d" 
            name="Offline Donations"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonationTrendsChart;