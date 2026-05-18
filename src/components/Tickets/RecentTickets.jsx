import React, { useState } from 'react';

const RecentTickets = () => {
 const [filter, setFilter] = useState('all');
  
  const bookings = [
    {
      id: 'BKG001',
      title: 'Laddu Prasadam Booking - Counter A',
      type: 'Prasadam',
      priority: 'High',
      status: 'processing',
      assignedTo: 'Rajesh Kumar',
      created: '10 min ago',
      dueIn: '30 min',
      customer: 'Venkatesh Sharma',
      amount: '₹2,500'
    },
    {
      id: 'BKG002',
      title: 'VIP Darshan Ticket Booking',
      type: 'Events',
      priority: 'Critical',
      status: 'pending',
      assignedTo: 'Priya Singh',
      created: '25 min ago',
      dueIn: '1 hour',
      customer: 'Priya Family',
      amount: '₹5,000'
    },
    {
      id: 'BKG003',
      title: 'Accommodation Booking - Room 101',
      type: 'Accommodation',
      priority: 'Medium',
      status: 'confirmed',
      assignedTo: 'Amit Patil',
      created: '1 hour ago',
      dueIn: '2 days',
      customer: 'Ramesh Kumar',
      amount: '₹3,200'
    },
    {
      id: 'BKG004',
      title: 'Saturday Special Pooja Booking',
      type: 'Events',
      priority: 'Low',
      status: 'pending',
      assignedTo: 'Sneha Reddy',
      created: '2 hours ago',
      dueIn: '5 hours',
      customer: 'Anita Desai',
      amount: '₹1,800'
    },
    {
      id: 'BKG005',
      title: 'Donation Receipt Generation',
      type: 'Donations',
      priority: 'Critical',
      status: 'escalated',
      assignedTo: 'Vikram Mehta',
      created: '3 hours ago',
      dueIn: 'Overdue',
      customer: 'Lakshmi Trust',
      amount: '₹25,000'
    }
  ];

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'Critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'High': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'Medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'Low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200';
      case 'processing': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'confirmed': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      case 'escalated': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'cancelled': return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Bookings
        </h3>
        
        <div className="flex space-x-2">
          {['all', 'pending', 'processing', 'confirmed'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-3 py-1 text-xs rounded-full transition-colors ${
                filter === f 
                  ? 'bg-indigo-600 text-white' 
                  : 'bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
              }`}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {bookings.map((booking) => (
          <div key={booking.id} className="p-4 border rounded-lg dark:border-gray-700 hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold text-gray-900 dark:text-white">{booking.title}</h4>
                  <span className="text-xs text-gray-500">#{booking.id}</span>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Customer: {booking.customer} • {booking.amount}
                </p>
              </div>
              <div className="flex space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(booking.priority)}`}>
                  {booking.priority}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                  {booking.status}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-sm mt-3">
              <div>
                <span className="text-gray-500 dark:text-gray-400 text-xs">Type:</span>
                <p className="font-medium text-xs">{booking.type}</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400 text-xs">Agent:</span>
                <p className="font-medium text-xs">{booking.assignedTo}</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400 text-xs">Created:</span>
                <p className="font-medium text-xs">{booking.created}</p>
              </div>
              <div>
                <span className="text-gray-500 dark:text-gray-400 text-xs">Due:</span>
                <p className={`font-medium text-xs ${booking.dueIn === 'Overdue' ? 'text-red-600' : ''}`}>
                  {booking.dueIn}
                </p>
              </div>
            </div>

            <div className="mt-3 flex justify-end space-x-2">
              <button className="px-3 py-1 text-xs bg-indigo-600 text-white rounded hover:bg-indigo-700">
                Process
              </button>
              <button className="px-3 py-1 text-xs border border-indigo-600 text-indigo-600 rounded hover:bg-indigo-50">
                Details
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t dark:border-gray-700">
        <button className="text-sm text-indigo-600 hover:text-indigo-700 dark:text-indigo-400">
          View All Bookings →
        </button>
      </div>
    </div>
  );
};
export default RecentTickets;