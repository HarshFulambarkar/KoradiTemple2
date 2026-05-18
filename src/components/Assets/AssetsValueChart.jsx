import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const AssetsValueChart = ({ timeRange }) => {
  const data = {
    month: [
      { month: 'Week 1', purchase: 87500000, current: 85400000, depreciation: 2100000 },
      { month: 'Week 2', purchase: 87500000, current: 84200000, depreciation: 3300000 },
      { month: 'Week 3', purchase: 87500000, current: 83100000, depreciation: 4400000 },
      { month: 'Week 4', purchase: 87500000, current: 81900000, depreciation: 5600000 },
    ],
    quarter: [
      { month: 'Jan', purchase: 87500000, current: 80100000, depreciation: 7400000 },
      { month: 'Feb', purchase: 87500000, current: 78200000, depreciation: 9300000 },
      { month: 'Mar', purchase: 87500000, current: 76400000, depreciation: 11100000 },
    ],
    year: [
      { month: 'Q1', purchase: 87500000, current: 74200000, depreciation: 13300000 },
      { month: 'Q2', purchase: 89500000, current: 72500000, depreciation: 17000000 },
      { month: 'Q3', purchase: 89500000, current: 69800000, depreciation: 19700000 },
      { month: 'Q4', purchase: 91500000, current: 65400000, depreciation: 26100000 },
    ]
  };

  const currentData = data[timeRange] || data.month;

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Asset Value Trend
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={currentData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="month" />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Legend />
          <Line type="monotone" dataKey="purchase" stroke="#8884d8" name="Purchase Value" />
          <Line type="monotone" dataKey="current" stroke="#82ca9d" name="Current Value" />
          <Line type="monotone" dataKey="depreciation" stroke="#ff8042" name="Depreciation" />
        </LineChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-3 gap-4 text-center">
        <div>
          <p className="text-xs text-gray-500">Total Depreciation</p>
          <p className="text-lg font-bold text-red-600">
            {formatCurrency(currentData[currentData.length - 1].depreciation)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Depreciation %</p>
          <p className="text-lg font-bold text-orange-600">
            {((currentData[currentData.length - 1].depreciation / currentData[0].purchase) * 100).toFixed(1)}%
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Value Retained</p>
          <p className="text-lg font-bold text-green-600">
            {((currentData[currentData.length - 1].current / currentData[0].purchase) * 100).toFixed(1)}%
          </p>
        </div>
      </div>
    </div>
  );
};

export default AssetsValueChart;