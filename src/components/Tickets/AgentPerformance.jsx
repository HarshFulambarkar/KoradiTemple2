import React from 'react';

const AgentPerformance = () => {
  const agents = [
    { name: 'Rajesh Kumar', assigned: 45, completed: 38, avgTime: '3.2h', rating: 4.8, status: 'online', bookings: 42 },
    { name: 'Priya Singh', assigned: 52, completed: 47, avgTime: '2.8h', rating: 4.9, status: 'online', bookings: 49 },
    { name: 'Amit Patil', assigned: 38, completed: 32, avgTime: '4.1h', rating: 4.5, status: 'busy', bookings: 35 },
    { name: 'Sneha Reddy', assigned: 41, completed: 36, avgTime: '3.5h', rating: 4.7, status: 'online', bookings: 39 },
    { name: 'Vikram Mehta', assigned: 29, completed: 22, avgTime: '4.8h', rating: 4.2, status: 'offline', bookings: 24 },
    { name: 'Meera Joshi', assigned: 35, completed: 31, avgTime: '3.9h', rating: 4.6, status: 'online', bookings: 33 },
  ];

  const getStatusColor = (status) => {
    switch(status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Booking Agent Performance
        </h3>
        <span className="text-sm text-gray-500">Today</span>
      </div>

      <div className="space-y-3 max-h-96 overflow-y-auto pr-2">
        {agents.map((agent, index) => (
          <div key={index} className="p-3 border rounded-lg dark:border-gray-700">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${getStatusColor(agent.status)}`}></div>
                <h4 className="font-medium text-gray-900 dark:text-white">{agent.name}</h4>
              </div>
              <div className="flex items-center">
                <span className="text-yellow-400 mr-1">★</span>
                <span className="text-sm font-medium">{agent.rating}</span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-2 text-center text-sm">
              {/* <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Queries</p>
                <p className="font-semibold text-gray-900 dark:text-white">{agent.assigned}</p>
              </div> */}
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Bookings</p>
                <p className="font-semibold text-green-600">{agent.bookings}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Completed</p>
                <p className="font-semibold text-blue-600">{agent.completed}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 dark:text-gray-400">Avg Time</p>
                <p className="font-semibold text-gray-900 dark:text-white">{agent.avgTime}</p>
              </div>
            </div>

            <div className="mt-2 flex justify-between text-xs text-gray-500">
              <span>Conversion Rate</span>
              <span>{Math.round((agent.bookings / agent.assigned) * 100)}%</span>
            </div>
            <div className="mt-1 w-full bg-gray-200 rounded-full h-1.5">
              <div
                className="h-1.5 rounded-full bg-green-500"
                style={{ width: `${(agent.bookings / agent.assigned) * 100}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 pt-3 border-t dark:border-gray-700">
        <div className="flex justify-between text-sm">
          <span className="text-gray-600 dark:text-gray-400">Team Status</span>
          <span className="font-bold text-gray-900 dark:text-white">
            {agents.filter(a => a.status === 'online').length} Online • {agents.filter(a => a.status === 'busy').length} Busy
          </span>
        </div>
      </div>
    </div>
  );
};

export default AgentPerformance;