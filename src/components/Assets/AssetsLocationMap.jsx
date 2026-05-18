import React from 'react';

const AssetsLocationMap = () => {
  const locations = [
    { name: 'Main Temple', assets: 450, value: 35000000, percentage: 36 },
    { name: 'North Hall', assets: 180, value: 12500000, percentage: 14.4 },
    { name: 'South Hall', assets: 165, value: 11200000, percentage: 13.2 },
    { name: 'Godown A', assets: 220, value: 8500000, percentage: 17.6 },
    { name: 'Godown B', assets: 135, value: 5800000, percentage: 10.8 },
    { name: 'Administration', assets: 100, value: 14500000, percentage: 8 },
  ];

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
    return `₹${value.toLocaleString()}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Assets by Location
      </h3>

      <div className="space-y-4">
        {locations.map((location, index) => (
          <div key={index}>
            <div className="flex justify-between text-sm mb-1">
              <div>
                <span className="font-medium text-gray-900 dark:text-white">{location.name}</span>
                <span className="text-xs text-gray-500 ml-2">{location.assets} assets</span>
              </div>
              <span className="font-medium text-gray-900 dark:text-white">
                {formatCurrency(location.value)}
              </span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
              <div
                className="h-2.5 rounded-full bg-indigo-600"
                style={{ width: `${location.percentage}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-6 grid grid-cols-2 gap-4">
        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-xs text-gray-500">Most Assets</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">Main Temple</p>
          <p className="text-sm text-gray-600">450 assets</p>
        </div>
        <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <p className="text-xs text-gray-500">Highest Value</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">Main Temple</p>
          <p className="text-sm text-gray-600">{formatCurrency(35000000)}</p>
        </div>
      </div>
    </div>
  );
};

export default AssetsLocationMap;