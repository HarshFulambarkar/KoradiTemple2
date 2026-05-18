import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const TicketCategoryStats = () => {
  const data = [
    { category: 'Prasadam', pending: 45, completed: 120, cancelled: 8 },
    { category: 'Accommodation', pending: 28, completed: 85, cancelled: 5 },
    { category: 'Events', pending: 35, completed: 95, cancelled: 6 },
    { category: 'Donations', pending: 15, completed: 70, cancelled: 2 },
    { category: 'Transport', pending: 12, completed: 40, cancelled: 3 },
    { category: 'Misc Services', pending: 20, completed: 60, cancelled: 4 },
  ];

  const totals = data.reduce((acc, item) => ({
    pending: acc.pending + item.pending,
    completed: acc.completed + item.completed,
    cancelled: acc.cancelled + item.cancelled
  }), { pending: 0, completed: 0, cancelled: 0 });

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Category-wise Booking Statistics
      </h3>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="category" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="pending" fill="#3b82f6" name="Pending" />
          <Bar dataKey="completed" fill="#22c55e" name="Completed" />
          <Bar dataKey="cancelled" fill="#ef4444" name="Cancelled" />
        </BarChart>
      </ResponsiveContainer>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center">
          <p className="text-2xl font-bold text-blue-600">{totals.pending}</p>
          <p className="text-xs text-gray-500">Pending Bookings</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-green-600">{totals.completed}</p>
          <p className="text-xs text-gray-500">Completed</p>
        </div>
        <div className="text-center">
          <p className="text-2xl font-bold text-red-600">{totals.cancelled}</p>
          <p className="text-xs text-gray-500">Cancelled</p>
        </div>
      </div>
    </div>
  );
};

export default TicketCategoryStats;