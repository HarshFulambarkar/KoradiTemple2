import React, { useState } from 'react';

const RecentTransactions = () => {
  const [transactions] = useState([
    {
      id: 'TRX001',
      type: 'in',
      item: 'Ghee (1L)',
      quantity: 50,
      fromTo: 'Dairy Farm',
      time: '10:30 AM',
      status: 'completed'
    },
    {
      id: 'TRX002',
      type: 'out',
      item: 'Laddu Prasad',
      quantity: 200,
      fromTo: 'Counter A',
      time: '10:15 AM',
      status: 'completed'
    },
    {
      id: 'TRX003',
      type: 'transfer',
      item: 'Marigold Flowers',
      quantity: 100,
      fromTo: 'Main → Flower',
      time: '09:45 AM',
      status: 'in-progress'
    },
    {
      id: 'TRX004',
      type: 'out',
      item: 'Incense Sticks',
      quantity: 30,
      fromTo: 'Counter B',
      time: '09:30 AM',
      status: 'completed'
    },
    {
      id: 'TRX005',
      type: 'in',
      item: 'Coconut',
      quantity: 500,
      fromTo: 'Fresh Farms',
      time: '08:45 AM',
      status: 'completed'
    }
  ]);

  const getTypeBadge = (type) => {
    const styles = {
      in: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
      out: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
      transfer: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
    };
    return styles[type] || styles.in;
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800">
          <tr>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Type</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Item</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Qty</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">From/To</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Time</th>
            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700">
          {transactions.map((trx) => (
            <tr key={trx.id} className="hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <td className="px-4 py-3">
                <span className={`px-2 py-1 text-xs rounded-full ${getTypeBadge(trx.type)}`}>
                  {trx.type}
                </span>
              </td>
              <td className="px-4 py-3 text-sm font-medium text-gray-900 dark:text-white">
                {trx.item}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                {trx.quantity}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                {trx.fromTo}
              </td>
              <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                {trx.time}
              </td>
              <td className="px-4 py-3">
                <span className={`px-2 py-1 text-xs rounded-full ${
                  trx.status === 'completed' 
                    ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                    : 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200'
                }`}>
                  {trx.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      <div className="mt-3 text-right">
        <button className="text-sm text-blue-600 hover:text-blue-700 dark:text-blue-400">
          View All Transactions →
        </button>
      </div>
    </div>
  );
};

export default RecentTransactions;