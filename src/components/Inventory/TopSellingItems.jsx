import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';

const TopSellingItems = () => {
  const data = [
    { name: 'Laddu Prasad', sales: 1250, revenue: 62500, color: '#8884d8' },
    { name: 'Marigold', sales: 980, revenue: 19600, color: '#82ca9d' },
    { name: 'Ghee', sales: 750, revenue: 112500, color: '#ffc658' },
    { name: 'Agarbatti', sales: 680, revenue: 13600, color: '#ff8042' },
    { name: 'Silk Cloth', sales: 450, revenue: 67500, color: '#0088fe' },
    { name: 'Puja Kit', sales: 380, revenue: 57000, color: '#00C49F' },
  ];

  return (
    <div className="space-y-4">
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={data} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis type="number" />
          <YAxis dataKey="name" type="category" width={100} />
          <Tooltip />
          <Bar dataKey="sales" fill="#8884d8">
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
      
      <div className="grid grid-cols-1 gap-2">
        {data.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
            <div className="flex items-center">
              <div className="w-3 h-3 rounded-full mr-2" style={{ backgroundColor: item.color }}></div>
              <span className="font-medium">{item.name}</span>
            </div>
            <div className="flex space-x-4">
              <span className="text-sm">Sales: {item.sales}</span>
              <span className="text-sm font-semibold">₹{item.revenue.toLocaleString()}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TopSellingItems;