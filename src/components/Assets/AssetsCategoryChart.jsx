import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const AssetsCategoryChart = () => {
  const data = [
    { name: 'Furniture', value: 350, amount: 15000000, color: '#8884d8' },
    { name: 'Electronics', value: 280, amount: 45000000, color: '#82ca9d' },
    { name: 'Vehicles', value: 15, amount: 12000000, color: '#ffc658' },
    { name: 'Idols/Deities', value: 45, amount: 8500000, color: '#ff8042' },
    { name: 'Equipment', value: 420, amount: 5800000, color: '#0088fe' },
    { name: 'Textiles', value: 140, amount: 1200000, color: '#00C49F' },
  ];

  const totalAssets = data.reduce((sum, item) => sum + item.value, 0);
  const totalValue = data.reduce((sum, item) => sum + item.amount, 0);

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Assets by Category
      </h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                fill="#8884d8"
                paddingAngle={2}
                dataKey="value"
                label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  {item.value}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                  {formatCurrency(item.amount)}
                </span>
              </div>
            </div>
          ))}
          
          <div className="pt-3 mt-3 border-t dark:border-gray-700">
            <div className="flex justify-between">
              <span className="font-medium text-gray-900 dark:text-white">Total</span>
              <span className="font-bold text-gray-900 dark:text-white">
                {totalAssets} Assets | {formatCurrency(totalValue)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetsCategoryChart;