import React from 'react';

const AssetsStatusDistribution = () => {
  const statusData = [
    { status: 'Operational', count: 985, color: 'bg-green-500', percentage: 78.8 },
    { status: 'Under Maintenance', count: 145, color: 'bg-yellow-500', percentage: 11.6 },
    { status: 'Needs Repair', count: 68, color: 'bg-orange-500', percentage: 5.4 },
    { status: 'Out of Service', count: 32, color: 'bg-red-500', percentage: 2.6 },
    { status: 'Reserved', count: 20, color: 'bg-blue-500', percentage: 1.6 },
  ];

  const conditionData = [
    { condition: 'Excellent', count: 450, color: 'bg-green-500', percentage: 36 },
    { condition: 'Good', count: 520, color: 'bg-blue-500', percentage: 41.6 },
    { condition: 'Fair', count: 180, color: 'bg-yellow-500', percentage: 14.4 },
    { condition: 'Poor', count: 100, color: 'bg-red-500', percentage: 8 },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Asset Status & Condition
      </h3>

      <div className="space-y-6">
        {/* Status Distribution */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Current Status
          </h4>
          <div className="space-y-3">
            {statusData.map((item, index) => (
              <div key={index}>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600 dark:text-gray-400">{item.status}</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {item.count} ({item.percentage}%)
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                  <div
                    className={`h-2.5 rounded-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Condition Distribution */}
        <div>
          <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
            Asset Condition
          </h4>
          <div className="grid grid-cols-2 gap-3">
            {conditionData.map((item, index) => (
              <div key={index} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 dark:text-gray-400">{item.condition}</span>
                  <span className="text-sm font-bold text-gray-900 dark:text-white">{item.percentage}%</span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
                <p className="text-xs text-gray-500 mt-1">{item.count} assets</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AssetsStatusDistribution;