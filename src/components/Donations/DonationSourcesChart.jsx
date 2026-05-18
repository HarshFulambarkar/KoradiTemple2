import React from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip, 
  Legend 
} from 'recharts';

const DonationSourcesChart = () => {
  const data = [
    { name: 'UPI', value: 45, amount: 1462500, color: '#8884d8' },
    { name: 'Cash', value: 25, amount: 812500, color: '#82ca9d' },
    { name: 'Credit Card', value: 15, amount: 487500, color: '#ffc658' },
    { name: 'Net Banking', value: 10, amount: 325000, color: '#ff8042' },
    { name: 'Cheque', value: 5, amount: 162500, color: '#0088fe' },
  ];

  const totalAmount = data.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Donation Sources
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Pie Chart */}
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

        {/* Legend and Amounts */}
        <div className="space-y-3">
          {data.map((item, index) => (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center">
                <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-700 dark:text-gray-300">{item.name}</span>
              </div>
              <div className="text-right">
                <span className="text-sm font-semibold text-gray-900 dark:text-white">
                  ₹{(item.amount / 100000).toFixed(1)}L
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 ml-2">
                  ({item.value}%)
                </span>
              </div>
            </div>
          ))}
          
          <div className="pt-3 mt-3 border-t dark:border-gray-700">
            <div className="flex justify-between">
              <span className="font-medium text-gray-900 dark:text-white">Total</span>
              <span className="font-bold text-gray-900 dark:text-white">
                ₹{(totalAmount / 100000).toFixed(1)}L
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <p className="text-xs text-gray-500 dark:text-gray-400">Online</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">75%</p>
        </div>
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <p className="text-xs text-gray-500 dark:text-gray-400">Offline</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">25%</p>
        </div>
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <p className="text-xs text-gray-500 dark:text-gray-400">Avg. Transaction</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">₹2,450</p>
        </div>
      </div>
    </div>
  );
};

export default DonationSourcesChart;