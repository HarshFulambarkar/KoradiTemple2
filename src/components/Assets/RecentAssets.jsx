import React from 'react';

const RecentAssets = () => {
  const assets = [
    {
      id: 'AST001',
      name: 'Copper Bell Set',
      category: 'Idols/Deities',
      location: 'Main Temple',
      value: 850000,
      condition: 'Excellent',
      status: 'operational',
      acquired: '2020-01-15',
      age: 4
    },
    {
      id: 'AST002',
      name: 'LED Projector',
      category: 'Electronics',
      location: 'North Hall',
      value: 125000,
      condition: 'Good',
      status: 'operational',
      acquired: '2022-06-20',
      age: 1.5
    },
    {
      id: 'AST003',
      name: 'Wooden Benches (10)',
      category: 'Furniture',
      location: 'South Hall',
      value: 250000,
      condition: 'Fair',
      status: 'needs-repair',
      acquired: '2018-03-10',
      age: 6
    },
    {
      id: 'AST004',
      name: 'Prasadam Packaging Machine',
      category: 'Equipment',
      location: 'Kitchen',
      value: 450000,
      condition: 'Good',
      status: 'operational',
      acquired: '2023-01-05',
      age: 1
    },
    {
      id: 'AST005',
      name: 'Temple Car (Silver)',
      category: 'Vehicles',
      location: 'Garage',
      value: 3500000,
      condition: 'Excellent',
      status: 'reserved',
      acquired: '2019-11-30',
      age: 4.5
    }
  ];

  const getConditionColor = (condition) => {
    switch(condition) {
      case 'Excellent': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'Good': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'Fair': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Poor': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'operational': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'maintenance': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'needs-repair': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'reserved': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (value) => {
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
    return `₹${value}`;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Assets
        </h3>
        <button className="text-sm text-indigo-600 hover:text-indigo-700">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="text-xs text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">
              <th className="text-left py-2">Asset</th>
              <th className="text-left py-2">Category</th>
              <th className="text-left py-2">Location</th>
              <th className="text-right py-2">Value</th>
              <th className="text-center py-2">Condition</th>
              <th className="text-center py-2">Status</th>
              <th className="text-center py-2">Age</th>
            </tr>
          </thead>
          <tbody>
            {assets.map((asset) => (
              <tr key={asset.id} className="text-sm border-b dark:border-gray-700 last:border-0 hover:bg-gray-50 dark:hover:bg-gray-700/50">
                <td className="py-3">
                  <div>
                    <p className="font-medium text-gray-900 dark:text-white">{asset.name}</p>
                    <p className="text-xs text-gray-500">{asset.id}</p>
                  </div>
                </td>
                <td className="py-3 text-gray-600 dark:text-gray-400">{asset.category}</td>
                <td className="py-3 text-gray-600 dark:text-gray-400">{asset.location}</td>
                <td className="py-3 text-right font-medium text-gray-900 dark:text-white">
                  {formatCurrency(asset.value)}
                </td>
                <td className="py-3 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getConditionColor(asset.condition)}`}>
                    {asset.condition}
                  </span>
                </td>
                <td className="py-3 text-center">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(asset.status)}`}>
                    {asset.status}
                  </span>
                </td>
                <td className="py-3 text-center text-gray-600 dark:text-gray-400">
                  {asset.age} yrs
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Quick Stats Footer */}
      <div className="mt-4 pt-3 border-t dark:border-gray-700 grid grid-cols-3 gap-4">
        <div>
          <p className="text-xs text-gray-500">Total Value</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">₹51.75L</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Avg Age</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white">3.4 years</p>
        </div>
        <div>
          <p className="text-xs text-gray-500">Need Attention</p>
          <p className="text-lg font-bold text-red-600">1</p>
        </div>
      </div>
    </div>
  );
};

export default RecentAssets;