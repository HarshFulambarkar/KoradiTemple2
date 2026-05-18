import React from 'react';

const ExpiryAlert = () => {
  const expiringItems = [
    {
      id: 1,
      name: 'Ghee (Premium)',
      batch: 'B2024-001',
      expiryDate: '2024-03-15',
      quantity: 25,
      daysLeft: 7,
      location: 'Cold Storage'
    },
    {
      id: 2,
      name: 'Prasad Packets',
      batch: 'B2024-002',
      expiryDate: '2024-03-10',
      quantity: 150,
      daysLeft: 2,
      location: 'Main Store'
    },
    {
      id: 3,
      name: 'Milk Products',
      batch: 'B2024-003',
      expiryDate: '2024-03-12',
      quantity: 40,
      daysLeft: 4,
      location: 'Cold Storage'
    },
    {
      id: 4,
      name: 'Flowers (Preserved)',
      batch: 'B2024-004',
      expiryDate: '2024-03-18',
      quantity: 80,
      daysLeft: 10,
      location: 'Flower Market'
    },
  ];

  const getDaysLeftColor = (days) => {
    if (days <= 3) return 'text-red-600 bg-red-100 dark:text-red-200 dark:bg-red-900';
    if (days <= 7) return 'text-orange-600 bg-orange-100 dark:text-orange-200 dark:bg-orange-900';
    return 'text-yellow-600 bg-yellow-100 dark:text-yellow-200 dark:bg-yellow-900';
  };

  return (
    <div className="space-y-3 max-h-96 overflow-y-auto">
      {expiringItems.map((item) => (
        <div 
          key={item.id} 
          className="p-3 border rounded-lg dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="font-semibold">{item.name}</h4>
              <p className="text-xs text-gray-500">Batch: {item.batch}</p>
            </div>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${getDaysLeftColor(item.daysLeft)}`}>
              {item.daysLeft} days left
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-gray-500 dark:text-gray-400">Quantity:</span>
              <span className="ml-1 font-medium">{item.quantity}</span>
            </div>
            <div>
              <span className="text-gray-500 dark:text-gray-400">Location:</span>
              <span className="ml-1 font-medium">{item.location}</span>
            </div>
            <div className="col-span-2">
              <span className="text-gray-500 dark:text-gray-400">Expires on:</span>
              <span className="ml-1 font-medium">{new Date(item.expiryDate).toLocaleDateString()}</span>
            </div>
          </div>

          <div className="mt-2 flex space-x-2">
            <button className="flex-1 px-2 py-1 text-xs bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
              Move to Front
            </button>
            <button className="flex-1 px-2 py-1 text-xs bg-green-600 text-white rounded hover:bg-green-700 transition-colors">
              Mark for Discount
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ExpiryAlert;