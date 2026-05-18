import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';


const TicketTrendsChart = ({ timeRange }) => {
 const data = {
    today: [
      { time: '6 AM', bookings: 4, completed: 2, cancelled: 0 },
      { time: '9 AM', bookings: 12, completed: 8, cancelled: 1 },
      { time: '12 PM', bookings: 18, completed: 15, cancelled: 1 },
      { time: '3 PM', bookings: 15, completed: 14, cancelled: 2 },
      { time: '6 PM', bookings: 8, completed: 10, cancelled: 0 },
      { time: '9 PM', bookings: 3, completed: 5, cancelled: 0 },
    ],
    week: [
      { time: 'Mon', bookings: 45, completed: 38, cancelled: 4 },
      { time: 'Tue', bookings: 52, completed: 45, cancelled: 3 },
      { time: 'Wed', bookings: 48, completed: 42, cancelled: 5 },
      { time: 'Thu', bookings: 58, completed: 50, cancelled: 4 },
      { time: 'Fri', bookings: 62, completed: 55, cancelled: 6 },
      { time: 'Sat', bookings: 38, completed: 35, cancelled: 2 },
      { time: 'Sun', bookings: 25, completed: 28, cancelled: 1 },
    ],
    month: [
      { time: 'Week 1', bookings: 185, completed: 165, cancelled: 12 },
      { time: 'Week 2', bookings: 210, completed: 190, cancelled: 15 },
      { time: 'Week 3', bookings: 195, completed: 185, cancelled: 10 },
      { time: 'Week 4', bookings: 225, completed: 210, cancelled: 18 },
    ]
  };

  const currentData = data[timeRange] || data.week;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
        Booking Trends
      </h3>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={currentData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="time" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Area 
            type="monotone" 
            dataKey="bookings" 
            stackId="1"
            stroke="#8884d8" 
            fill="#8884d8" 
            name="New Bookings"
          />
          <Area 
            type="monotone" 
            dataKey="completed" 
            stackId="2"
            stroke="#82ca9d" 
            fill="#82ca9d" 
            name="Completed"
          />
          <Area 
            type="monotone" 
            dataKey="cancelled" 
            stackId="3"
            stroke="#ff8042" 
            fill="#ff8042" 
            name="Cancelled"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TicketTrendsChart;