import React from 'react';

const PriorityMatrix = () => {
 const matrix = [
    { priority: 'VIP/Critical', count: 12, color: 'bg-red-500', percentage: 8 },
    { priority: 'Urgent', count: 35, color: 'bg-orange-500', percentage: 22 },
    { priority: 'Regular', count: 65, color: 'bg-yellow-500', percentage: 40 },
    { priority: 'Advance Booking', count: 48, color: 'bg-green-500', percentage: 30 },
  ];

  const slaData = [
    { priority: 'VIP/Critical', sla: '15 min', met: 92, breached: 8 },
    { priority: 'Urgent', sla: '30 min', met: 85, breached: 15 },
    { priority: 'Regular', sla: '2 hours', met: 88, breached: 12 },
    { priority: 'Advance Booking', sla: '24 hours', met: 96, breached: 4 },
  ];

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Booking Priority & SLA Matrix
      </h3>

      {/* Priority Distribution */}
      <div className="mb-6">
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Current Bookings by Priority
        </h4>
        <div className="space-y-3">
          {matrix.map((item, index) => (
            <div key={index}>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-gray-600 dark:text-gray-400">{item.priority}</span>
                <span className="font-medium text-gray-900 dark:text-white">
                  {item.count} bookings ({item.percentage}%)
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

      {/* SLA Performance */}
      <div>
        <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          SLA Performance
        </h4>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-xs text-gray-500 dark:text-gray-400 border-b dark:border-gray-700">
                <th className="text-left py-2">Priority</th>
                <th className="text-left py-2">Response Time</th>
                <th className="text-left py-2">Met %</th>
                <th className="text-left py-2">Breached</th>
              </tr>
            </thead>
            <tbody>
              {slaData.map((item, index) => (
                <tr key={index} className="text-sm border-b dark:border-gray-700 last:border-0">
                  <td className="py-2">
                    <span className={`inline-block w-2 h-2 rounded-full mr-2 ${
                      item.priority === 'VIP/Critical' ? 'bg-red-500' :
                      item.priority === 'Urgent' ? 'bg-orange-500' :
                      item.priority === 'Regular' ? 'bg-yellow-500' : 'bg-green-500'
                    }`}></span>
                    {item.priority}
                  </td>
                  <td className="py-2 text-gray-600 dark:text-gray-400">{item.sla}</td>
                  <td className="py-2">
                    <span className="font-medium text-green-600 dark:text-green-400">
                      {item.met}%
                    </span>
                  </td>
                  <td className="py-2">
                    <span className="font-medium text-red-600 dark:text-red-400">
                      {item.breached}%
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-3 gap-2 text-center">
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <p className="text-xs text-gray-500 dark:text-gray-400">Avg Response</p>
          <p className="text-sm font-bold text-gray-900 dark:text-white">2.5 min</p>
        </div>
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <p className="text-xs text-gray-500 dark:text-gray-400">SLA Met</p>
          <p className="text-sm font-bold text-green-600">89%</p>
        </div>
        <div className="p-2 bg-gray-50 dark:bg-gray-700 rounded">
          <p className="text-xs text-gray-500 dark:text-gray-400">Escalated</p>
          <p className="text-sm font-bold text-red-600">15</p>
        </div>
      </div>
    </div>
  );
};

export default PriorityMatrix;