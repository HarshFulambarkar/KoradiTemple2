import React from 'react';

const MaintenanceSchedule = () => {
  const schedules = [
    {
      asset: 'Temple Generator',
      category: 'Electronics',
      lastMaintenance: '2024-02-15',
      nextDue: '2024-03-15',
      status: 'upcoming',
      priority: 'high',
      daysLeft: 5
    },
    {
      asset: 'Prasadam Kitchen Equipment',
      category: 'Equipment',
      lastMaintenance: '2024-02-20',
      nextDue: '2024-03-10',
      status: 'overdue',
      priority: 'critical',
      daysLeft: -5
    },
    {
      asset: 'Temple Vehicle - Bus',
      category: 'Vehicles',
      lastMaintenance: '2024-02-01',
      nextDue: '2024-03-01',
      status: 'overdue',
      priority: 'high',
      daysLeft: -4
    },
    {
      asset: 'AC Units - Main Hall',
      category: 'Electronics',
      lastMaintenance: '2024-02-10',
      nextDue: '2024-03-20',
      status: 'upcoming',
      priority: 'medium',
      daysLeft: 10
    },
    {
      asset: 'Wooden Furniture',
      category: 'Furniture',
      lastMaintenance: '2024-01-15',
      nextDue: '2024-04-15',
      status: 'scheduled',
      priority: 'low',
      daysLeft: 35
    }
  ];

  const getPriorityColor = (priority) => {
    switch(priority) {
      case 'critical': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'high': return 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'overdue': return 'text-red-600 font-semibold';
      case 'upcoming': return 'text-orange-600';
      case 'scheduled': return 'text-green-600';
      default: return 'text-gray-600';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Maintenance Schedule
        </h3>
        <span className="text-sm text-gray-500">Next 30 days</span>
      </div>

      <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
        {schedules.map((item, index) => (
          <div key={index} className="p-3 border rounded-lg dark:border-gray-700">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h4 className="font-medium text-gray-900 dark:text-white">{item.asset}</h4>
                <p className="text-xs text-gray-500">{item.category}</p>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(item.priority)}`}>
                {item.priority}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-sm">
              <div>
                <span className="text-xs text-gray-500">Last:</span>
                <p className="font-medium text-xs">{item.lastMaintenance}</p>
              </div>
              <div>
                <span className="text-xs text-gray-500">Next:</span>
                <p className={`font-medium text-xs ${getStatusColor(item.status)}`}>
                  {item.nextDue}
                </p>
              </div>
            </div>

            <div className="mt-2 flex justify-between items-center">
              <span className="text-xs text-gray-500">
                {item.daysLeft > 0 
                  ? `${item.daysLeft} days remaining` 
                  : `${Math.abs(item.daysLeft)} days overdue`}
              </span>
              <button className="text-xs text-indigo-600 hover:text-indigo-700">
                Schedule
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="mt-4 pt-3 border-t dark:border-gray-700">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600">Overdue:</span>
          <span className="font-bold text-red-600">2</span>
          <span className="text-gray-600">Upcoming:</span>
          <span className="font-bold text-orange-600">2</span>
          <span className="text-gray-600">Scheduled:</span>
          <span className="font-bold text-green-600">1</span>
        </div>
      </div>
    </div>
  );
};

export default MaintenanceSchedule;