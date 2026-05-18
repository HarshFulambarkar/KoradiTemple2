import { useState } from "react";
import {
  UserGroupIcon,
  ClockIcon,
  CalendarIcon,
  CurrencyRupeeIcon,
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  FunnelIcon,
} from "@heroicons/react/24/outline";

const VIPDarshan = () => {
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [filterStatus, setFilterStatus] = useState("all");

  const vipSlots = [
    { 
      id: "VIP001", 
      time: "06:00 AM - 07:00 AM", 
      total: 50, 
      booked: 45, 
      available: 5,
      rate: "₹500",
      status: "available"
    },
    { 
      id: "VIP002", 
      time: "07:00 AM - 08:00 AM", 
      total: 50, 
      booked: 50, 
      available: 0,
      rate: "₹500",
      status: "full"
    },
    { 
      id: "VIP003", 
      time: "08:00 AM - 09:00 AM", 
      total: 50, 
      booked: 38, 
      available: 12,
      rate: "₹500",
      status: "available"
    },
    { 
      id: "VIP004", 
      time: "09:00 AM - 10:00 AM", 
      total: 50, 
      booked: 25, 
      available: 25,
      rate: "₹500",
      status: "available"
    },
    { 
      id: "VIP005", 
      time: "10:00 AM - 11:00 AM", 
      total: 50, 
      booked: 15, 
      available: 35,
      rate: "₹500",
      status: "available"
    },
    { 
      id: "VIP006", 
      time: "11:00 AM - 12:00 PM", 
      total: 50, 
      booked: 10, 
      available: 40,
      rate: "₹500",
      status: "available"
    },
  ];

  const recentBookings = [
    { id: "BKG001", name: "Rajesh Sharma", slots: 2, amount: "₹1,000", time: "06:00 AM", status: "confirmed" },
    { id: "BKG002", name: "Priya Patel", slots: 4, amount: "₹2,000", time: "07:00 AM", status: "confirmed" },
    { id: "BKG003", name: "Amit Kumar", slots: 1, amount: "₹500", time: "08:00 AM", status: "pending" },
  ];

  const stats = [
    { label: "Total Slots Today", value: "350", icon: "🎫", change: "+50 yesterday" },
    { label: "Booked Slots", value: "183", icon: "✅", change: "52.3% occupancy" },
    { label: "Available Slots", value: "167", icon: "🟢", change: "47.7% available" },
    { label: "Total Collection", value: "₹91,500", icon: "💰", change: "Today's revenue" },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">VIP Darshan Management</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage VIP darshan slots and bookings</p>
        </div>
        <div className="flex gap-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          <button className="px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">
            Configure Slots
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                <p className="text-2xl font-semibold text-gray-900 dark:text-white mt-1">{stat.value}</p>
              </div>
              <div className="text-3xl">{stat.icon}</div>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Time Slots Grid */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Available Time Slots</h2>
          <div className="flex gap-2">
            <select
              className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
            >
              <option value="all">All Slots</option>
              <option value="available">Available</option>
              <option value="full">Full</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {vipSlots.map((slot) => (
            <div
              key={slot.id}
              className={`p-4 border rounded-lg ${
                slot.status === "full"
                  ? "bg-gray-50 dark:bg-gray-900 border-gray-200 dark:border-gray-700"
                  : "bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-brand-500 dark:hover:border-brand-500"
              }`}
            >
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{slot.time}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Slot ID: {slot.id}</p>
                </div>
                <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                  slot.status === "available"
                    ? "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400"
                    : "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400"
                }`}>
                  {slot.status === "available" ? "Available" : "Full"}
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Total Slots:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{slot.total}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Booked:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{slot.booked}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Available:</span>
                  <span className={`font-medium ${slot.available > 0 ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                    {slot.available}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600 dark:text-gray-400">Rate per person:</span>
                  <span className="font-medium text-gray-900 dark:text-white">{slot.rate}</span>
                </div>
              </div>

              {slot.available > 0 && (
                <button className="w-full mt-4 px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">
                  Book Now
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Recent Bookings */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent VIP Bookings</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-gray-900">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Booking ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Devotee Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Slots</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Amount</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Time Slot</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Status</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {recentBookings.map((booking) => (
                <tr key={booking.id}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-brand-600">{booking.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white">{booking.name}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{booking.slots}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{booking.amount}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600 dark:text-gray-300">{booking.time}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                      booking.status === "confirmed"
                        ? "bg-green-100 text-green-800"
                        : "bg-yellow-100 text-yellow-800"
                    }`}>
                      {booking.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-brand-600 hover:text-brand-800 mr-3">View</button>
                    <button className="text-gray-600 hover:text-gray-800">Print</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default VIPDarshan;