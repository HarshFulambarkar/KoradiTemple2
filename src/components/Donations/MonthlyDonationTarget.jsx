import React from 'react';
import { CircularProgressbar, buildStyles } from 'react-circular-progressbar';
import 'react-circular-progressbar/dist/styles.css';

const MonthlyDonationTarget = () => {
  const targetData = {
    monthly: {
      target: 5000000,
      achieved: 3850000,
      remaining: 1150000,
      percentage: 77,
      daysLeft: 12
    },
    categories: [
      { name: 'General Donation', target: 2500000, achieved: 1950000, color: '#8884d8' },
      { name: 'Prasadam Fund', target: 1000000, achieved: 820000, color: '#82ca9d' },
      { name: 'Temple Maintenance', target: 800000, achieved: 580000, color: '#ffc658' },
      { name: 'Community Programs', target: 700000, achieved: 500000, color: '#ff8042' },
    ]
  };

  const formatCurrency = (value) => {
  // For values in Crores (>= 1 Crore)
  if (value >= 10000000) {
    const crores = (value / 10000000).toFixed(2);
    // Remove .00 if it's a whole number
    const formatted = crores.endsWith('.00') ? parseInt(crores) : crores;
    return `₹${formatted} Crore`;
  }
  
  // For values in Lakhs (>= 1 Lakh)
  if (value >= 100000) {
    const lakhs = (value / 100000).toFixed(2);
    const formatted = lakhs.endsWith('.00') ? parseInt(lakhs) : lakhs;
    return `₹${formatted} Lakh`;
  }
  
  // For values in Thousands (>= 1,000)
  if (value >= 1000) {
    const thousands = (value / 1000).toFixed(2);
    const formatted = thousands.endsWith('.00') ? parseInt(thousands) : thousands;
    return `₹${formatted} Thousand`;
  }
  
  // For values less than 1000
  return `₹${value}`;
};

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Monthly Donation Target
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {targetData.monthly.daysLeft} days left
        </span>
      </div>

      {/* Circular Progress */}
      <div className="flex justify-center mb-6">
        <div className="w-48 h-48">
          <CircularProgressbar
            value={targetData.monthly.percentage}
            text={`${targetData.monthly.percentage}%`}
            styles={buildStyles({
              textSize: '16px',
              pathColor: '#4f46e5',
              textColor: '#4f46e5',
              trailColor: '#e5e7eb',
              backgroundColor: '#3e98c7',
            })}
          />
        </div>
      </div>

      {/* Target Summary */}
      <div className="text-center mb-6">
        <p className="text-3xl font-bold text-gray-900 dark:text-white">
          {formatCurrency(targetData.monthly.achieved)}
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-400">
          of {formatCurrency(targetData.monthly.target)} target
        </p>
        <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
          Need {formatCurrency(targetData.monthly.remaining)} more to reach target
        </p>
      </div>

      {/* Category Progress */}
      <div className="space-y-4">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300">
          Category Breakdown
        </h4>
        {targetData.categories.map((category, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-600 dark:text-gray-400">{category.name}</span>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(category.achieved)} / {formatCurrency(category.target)}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div
                className="h-2.5 rounded-full transition-all duration-300"
                style={{
                  width: `${(category.achieved / category.target) * 100}%`,
                  backgroundColor: category.color
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm font-medium">
          View Details
        </button>
        <button className="px-4 py-2 border border-indigo-600 text-indigo-600 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition-colors text-sm font-medium">
          Share Progress
        </button>
      </div>
    </div>
  );
};

export default MonthlyDonationTarget;