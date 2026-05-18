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

const DonationStatistics = ({ timeRange }) => {
  const data = {
    today: [
      { hour: '6-9 AM', donors: 45, amount: 68000, avg: 1511 },
      { hour: '9-12 PM', donors: 82, amount: 125000, avg: 1524 },
      { hour: '12-3 PM', donors: 78, amount: 118000, avg: 1513 },
      { hour: '3-6 PM', donors: 56, amount: 85000, avg: 1518 },
      { hour: '6-9 PM', donors: 34, amount: 52000, avg: 1529 },
    ],
    week: [
      { day: 'Mon', donors: 210, amount: 285000, avg: 1357 },
      { day: 'Tue', donors: 195, amount: 265000, avg: 1359 },
      { day: 'Wed', donors: 225, amount: 305000, avg: 1356 },
      { day: 'Thu', donors: 245, amount: 335000, avg: 1367 },
      { day: 'Fri', donors: 280, amount: 385000, avg: 1375 },
      { day: 'Sat', donors: 320, amount: 445000, avg: 1391 },
      { day: 'Sun', donors: 295, amount: 410000, avg: 1390 },
    ],
    month: [
      { week: 'Week 1', donors: 1420, amount: 1950000, avg: 1373 },
      { week: 'Week 2', donors: 1480, amount: 2050000, avg: 1385 },
      { week: 'Week 3', donors: 1550, amount: 2180000, avg: 1406 },
      { week: 'Week 4', donors: 1620, amount: 2320000, avg: 1432 },
    ]
  };

  const currentData = data[timeRange] || data.week;
  const xAxisKey = timeRange === 'today' ? 'hour' : timeRange === 'week' ? 'day' : 'week';

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Donation Statistics
      </h3>
      <ResponsiveContainer width="100%" height={350}>
        <ComposedChart data={currentData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey={xAxisKey} />
          <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
          <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
          <Tooltip />
          <Legend />
          <Bar yAxisId="left" dataKey="donors" fill="#8884d8" name="Number of Donors" />
          <Bar yAxisId="right" dataKey="amount" fill="#82ca9d" name="Donation Amount (₹)" />
          <Line yAxisId="right" type="monotone" dataKey="avg" stroke="#ff7300" name="Average Donation" />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
};

export default DonationStatistics;