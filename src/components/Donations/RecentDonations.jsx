import React, { useState } from 'react';

const RecentDonations = () => {
  const [filter, setFilter] = useState('all');
  
  const donations = [
    {
      id: 'DON001',
      donor: 'Rajesh Sharma',
      amount: 11000,
      type: 'online',
      paymentMethod: 'UPI',
      purpose: 'General Donation',
      time: '2 minutes ago',
      status: 'completed',
      isRecurring: true
    },
    {
      id: 'DON002',
      donor: 'Priya Patel',
      amount: 5000,
      type: 'offline',
      paymentMethod: 'Cash',
      purpose: 'Prasadam Fund',
      time: '15 minutes ago',
      status: 'completed',
      isRecurring: false
    },
    {
      id: 'DON003',
      donor: 'Amit Kumar',
      amount: 25000,
      type: 'online',
      paymentMethod: 'Credit Card',
      purpose: 'Temple Maintenance',
      time: '1 hour ago',
      status: 'completed',
      isRecurring: false
    },
    {
      id: 'DON004',
      donor: 'Sneha Reddy',
      amount: 2100,
      type: 'online',
      paymentMethod: 'Net Banking',
      purpose: 'Community Programs',
      time: '3 hours ago',
      status: 'processing',
      isRecurring: false
    },
    {
      id: 'DON005',
      donor: 'Vikram Mehta',
      amount: 5100,
      type: 'offline',
      paymentMethod: 'Cheque',
      purpose: 'General Donation',
      time: '5 hours ago',
      status: 'pending',
      isRecurring: true
    },
    {
      id: 'DON006',
      donor: 'Meera Joshi',
      amount: 1500,
      type: 'online',
      paymentMethod: 'UPI',
      purpose: 'Prasadam Fund',
      time: '6 hours ago',
      status: 'completed',
      isRecurring: false
    },
    {
      id: 'DON007',
      donor: 'Suresh Nair',
      amount: 30000,
      type: 'online',
      paymentMethod: 'Bank Transfer',
      purpose: 'Temple Maintenance',
      time: '8 hours ago',
      status: 'completed',
      isRecurring: true
    }
  ];

  const getTypeIcon = (type) => {
    return type === 'online' ? '🌐' : '🏦';
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'completed':
        return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'processing':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'pending':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredDonations = filter === 'all' 
    ? donations 
    : donations.filter(d => d.type === filter);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Donations
        </h3>
        
        {/* Filter Buttons */}
        <div className="flex space-x-2">
          <button
            onClick={() => setFilter('all')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              filter === 'all' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            All
          </button>
          <button
            onClick={() => setFilter('online')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              filter === 'online' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            Online
          </button>
          <button
            onClick={() => setFilter('offline')}
            className={`px-3 py-1 text-xs rounded-full transition-colors ${
              filter === 'offline' 
                ? 'bg-indigo-600 text-white' 
                : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
            }`}
          >
            Offline
          </button>
        </div>
      </div>

      {/* Donations List */}
      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {filteredDonations.map((donation) => (
          <div
            key={donation.id}
            className="p-4 border rounded-lg dark:border-gray-700 hover:shadow-md transition-shadow"
          >
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-indigo-100 dark:bg-indigo-900/30 rounded-full flex items-center justify-center text-lg">
                  {getTypeIcon(donation.type)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white">
                    {donation.donor}
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {donation.id} • {donation.time}
                  </p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(donation.status)}`}>
                {donation.status}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-gray-500 dark:text-gray-400">Amount:</span>
                <span className="ml-1 font-bold text-gray-900 dark:text-white">
                  ₹{donation.amount.toLocaleString()}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Payment:</span>
                <span className="ml-1 text-gray-900 dark:text-white">
                  {donation.paymentMethod}
                </span>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400">Purpose:</span>
                <span className="ml-1 text-gray-900 dark:text-white">
                  {donation.purpose}
                </span>
              </div>
              <div>
                {donation.isRecurring && (
                  <span className="text-xs bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200 px-2 py-1 rounded-full">
                    Recurring
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary Footer */}
      <div className="mt-4 pt-3 border-t dark:border-gray-700">
        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            Total: <span className="font-bold text-gray-900 dark:text-white">
              ₹{filteredDonations.reduce((sum, d) => sum + d.amount, 0).toLocaleString()}
            </span>
          </div>
          <button className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
            View All →
          </button>
        </div>
      </div>
    </div>
  );
};

export default RecentDonations;