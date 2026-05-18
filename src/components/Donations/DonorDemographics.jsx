import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const DonorDemographics = () => {
  const ageGroups = [
    { name: '18-25 years', value: 15, color: '#8884d8' },
    { name: '26-35 years', value: 28, color: '#82ca9d' },
    { name: '36-50 years', value: 32, color: '#ffc658' },
    { name: '51-65 years', value: 18, color: '#ff8042' },
    { name: '65+ years', value: 7, color: '#0088fe' },
  ];

  const locations = [
    { name: 'Mumbai', value: 35, color: '#8884d8' },
    { name: 'Pune', value: 20, color: '#82ca9d' },
    { name: 'Nagpur', value: 18, color: '#ffc658' },
    { name: 'Other Cities', value: 15, color: '#ff8042' },
    { name: 'International', value: 12, color: '#0088fe' },
  ];

  const donationFrequency = [
    { name: 'First Time', value: 30, color: '#8884d8' },
    { name: 'Occasional', value: 25, color: '#82ca9d' },
    { name: 'Monthly', value: 20, color: '#ffc658' },
    { name: 'Weekly', value: 15, color: '#ff8042' },
    { name: 'Daily', value: 10, color: '#0088fe' },
  ];

  const DonutChart = ({ data, title }) => (
    <div className="text-center">
      <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">{title}</h4>
      <ResponsiveContainer width="100%" height={200}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            fill="#8884d8"
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
        </PieChart>
      </ResponsiveContainer>
      <div className="mt-2 space-y-1">
        {data.map((item, index) => (
          <div key={index} className="flex justify-between text-xs">
            <span className="flex items-center">
              <span className="w-2 h-2 rounded-full mr-1" style={{ backgroundColor: item.color }}></span>
              {item.name}
            </span>
            <span className="font-medium">{item.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
        Donor Demographics
      </h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <DonutChart data={ageGroups} title="Age Groups" />
        <DonutChart data={locations} title="Locations" />
        <DonutChart data={donationFrequency} title="Donation Frequency" />
      </div>

      {/* Summary Stats */}
      <div className="mt-6 pt-6 border-t dark:border-gray-700">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">65%</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Repeat Donors</p>
          </div>
          <div className="text-center">
            <p className="text-2xl font-bold text-gray-900 dark:text-white">₹2,850</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">Avg Lifetime Value</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorDemographics;