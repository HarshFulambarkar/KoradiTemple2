import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const AssetsDepreciationChart = () => {
  const data = [
    { category: 'Electronics', purchase: 45000000, current: 28500000, depreciation: 16500000, rate: 36.7 },
    { category: 'Vehicles', purchase: 12000000, current: 8200000, depreciation: 3800000, rate: 31.7 },
    { category: 'Furniture', purchase: 15000000, current: 11200000, depreciation: 3800000, rate: 25.3 },
    { category: 'Equipment', purchase: 5800000, current: 4200000, depreciation: 1600000, rate: 27.6 },
    { category: 'Textiles', purchase: 1200000, current: 850000, depreciation: 350000, rate: 29.2 },
    { category: 'Idols', purchase: 8500000, current: 8200000, depreciation: 300000, rate: 3.5 },
  ];

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Depreciation by Category
      </h3>

      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis tickFormatter={formatCurrency} />
          <Tooltip formatter={(value) => formatCurrency(value)} />
          <Bar dataKey="purchase" fill="#8884d8" name="Purchase Value" />
          <Bar dataKey="current" fill="#82ca9d" name="Current Value" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 space-y-2">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between text-sm">
            <span className="text-gray-600 dark:text-gray-400">{item.category}</span>
            <div className="flex space-x-4">
              <span className="text-gray-900 dark:text-white w-24 text-right">
                {formatCurrency(item.depreciation)}
              </span>
              <span className={`w-16 text-right font-medium ${
                item.rate > 30 ? 'text-red-600' : 
                item.rate > 20 ? 'text-orange-600' : 
                'text-green-600'
              }`}>
                {item.rate}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AssetsDepreciationChart;