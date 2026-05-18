import React from 'react';

const StockAlertsList = () => {
  const alerts = [
    { 
      id: 1, 
      item: 'Ghee (1L)',
      currentStock: 15,
      minStock: 50,
      status: 'critical',
      location: 'Main Store'
    },
    { 
      id: 2, 
      item: 'Marigold Flowers',
      currentStock: 25,
      minStock: 40,
      status: 'warning',
      location: 'Flower Market'
    },
    { 
      id: 3, 
      item: 'Laddu Prasad',
      currentStock: 80,
      minStock: 100,
      status: 'warning',
      location: 'Prasad Counter'
    },
    { 
      id: 4, 
      item: 'Incense Sticks',
      currentStock: 30,
      minStock: 60,
      status: 'critical',
      location: 'Main Store'
    },
    { 
      id: 5, 
      item: 'Silk Cloth',
      currentStock: 12,
      minStock: 25,
      status: 'critical',
      location: 'Store B'
    },
    { 
      id: 6, 
      item: 'Coconut',
      currentStock: 45,
      minStock: 80,
      status: 'warning',
      location: 'Store A'
    },
  ];

  const getStatusColor = (status) => {
    return status === 'critical' 
      ? 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200'
      : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
  };

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {alerts.map((alert) => (
        <div 
          key={alert.id} 
          className="p-3 border rounded-lg dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start mb-2">
            <h4 className="font-semibold">{alert.item}</h4>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(alert.status)}`}>
              {alert.status === 'critical' ? 'Critical' : 'Warning'}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Current:</span>
              <span className="ml-1 font-medium">{alert.currentStock}</span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Min Required:</span>
              <span className="ml-1 font-medium">{alert.minStock}</span>
            </div>
            <div className="col-span-2">
              <span className="text-gray-500 dark:text-gray-400">Location:</span>
              <span className="ml-1 font-medium">{alert.location}</span>
            </div>
          </div>
          <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`h-2 rounded-full ${alert.status === 'critical' ? 'bg-red-500' : 'bg-yellow-500'}`}
              style={{ width: `${(alert.currentStock / alert.minStock) * 100}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StockAlertsList;