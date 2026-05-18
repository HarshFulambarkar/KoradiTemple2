import React from 'react';

const MonthlyTicketTarget = () => {
const targetData = {
    monthly: {
      target: 1000,
      completed: 785,
      remaining: 215,
      percentage: 78.5,
      daysLeft: 12,
      avgPerDay: 18
    },
    categories: [
      { name: 'Prasadam Bookings', target: 350, completed: 290, color: '#8884d8' },
      { name: 'Accommodation', target: 250, completed: 195, color: '#82ca9d' },
      { name: 'Event Tickets', target: 200, completed: 155, color: '#ffc658' },
      { name: 'Donation Receipts', target: 120, completed: 95, color: '#ff8042' },
      { name: 'Transport Bookings', target: 80, completed: 50, color: '#0088fe' },
    ]
  };

  // Custom SVG Circular Progress
  const size = 180;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (targetData.monthly.percentage / 100) * circumference;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-4 md:mb-6">
        <h3 className="text-base md:text-lg font-semibold text-gray-900 dark:text-white">
          Monthly Booking Target
        </h3>
        <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded-full">
          {targetData.monthly.daysLeft} days left
        </span>
      </div>

      {/* Main Content - Pie Chart on Left, Categories on Right */}
      <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
        
        {/* Left Side - Pie Chart and Summary */}
        <div className="lg:w-1/2">
          {/* Circular Progress */}
          <div className="flex justify-center mb-4">
            <div className="relative w-36 h-36 sm:w-40 sm:h-40 md:w-48 md:h-48">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  fill="none"
                  stroke="#e5e7eb"
                  strokeWidth={strokeWidth}
                  className="dark:stroke-gray-700"
                />
                <circle
                  cx="50%"
                  cy="50%"
                  r={radius}
                  fill="none"
                  stroke="#4f46e5"
                  strokeWidth={strokeWidth}
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={offset}
                  className="transition-all duration-500"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <span className="text-xl sm:text-2xl md:text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                    {targetData.monthly.percentage}%
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Target Summary - Below Pie Chart */}
          <div className="text-center">
            <p className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
              {targetData.monthly.completed} / {targetData.monthly.target}
            </p>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              bookings completed
            </p>
            <div className="mt-3 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Need <span className="font-bold text-indigo-600 dark:text-indigo-400">{targetData.monthly.remaining}</span> more to reach target
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Avg {targetData.monthly.avgPerDay} bookings/day needed
              </p>
            </div>
          </div>
        </div>

        {/* Right Side - Category Progress */}
        <div className="lg:w-1/2">
          <div className="bg-gray-50 dark:bg-gray-700/30 rounded-xl p-4 md:p-5 h-full">
            <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-4 flex items-center">
              <svg className="w-4 h-4 mr-2 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
              Booking Type Breakdown
            </h4>
            
            <div className="space-y-3 md:space-y-4 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
              {targetData.categories.map((category, index) => {
                const percentage = (category.completed / category.target) * 100;
                return (
                  <div key={index} className="group">
                    <div className="flex justify-between items-center text-xs md:text-sm mb-1">
                      <span className="text-gray-600 dark:text-gray-400 font-medium">{category.name}</span>
                      <span className="font-semibold text-gray-900 dark:text-white">
                        {category.completed}/{category.target}
                        <span className="text-xs text-gray-500 ml-1">({Math.round(percentage)}%)</span>
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5 overflow-hidden">
                      <div
                        className="h-2.5 rounded-full transition-all duration-500 ease-out group-hover:opacity-80"
                        style={{
                          width: `${percentage}%`,
                          backgroundColor: category.color
                        }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="mt-6 grid grid-cols-2 gap-3">
        <div className="p-3 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-700 dark:to-gray-800 rounded-lg text-center border border-blue-100 dark:border-gray-600">
          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-center">
            <svg className="w-3 h-3 mr-1 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Pending Bookings
          </p>
          <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">89</p>
        </div>
        <div className="p-3 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-700 dark:to-gray-800 rounded-lg text-center border border-purple-100 dark:border-gray-600">
          <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center justify-center">
            <svg className="w-3 h-3 mr-1 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Avg Booking Time
          </p>
          <p className="text-lg md:text-xl font-bold text-gray-900 dark:text-white">4.5 min</p>
        </div>
      </div>
    </div>
  );
};

export default MonthlyTicketTarget;