import { useState } from "react";
import {
  MagnifyingGlassIcon,
  FunnelIcon,
  UserPlusIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
} from "@heroicons/react/24/outline";

const DonorsMaster = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  const donors = [
    { 
      id: "DNR001", 
      name: "Rajesh Sharma", 
      email: "rajesh.s@email.com", 
      phone: "+91 98765 43210",
      location: "Mumbai, Maharashtra",
      totalDonations: "₹45,000",
      lastDonation: "2024-03-15",
      category: "Individual",
      status: "Active"
    },
    { 
      id: "DNR002", 
      name: "Mumbai Charitable Trust", 
      email: "contact@mctrust.org", 
      phone: "+91 22 1234 5678",
      location: "Mumbai, Maharashtra",
      totalDonations: "₹2,50,000",
      lastDonation: "2024-03-12",
      category: "Trust",
      status: "Active"
    },
    { 
      id: "DNR003", 
      name: "Priya Patel", 
      email: "priya.p@email.com", 
      phone: "+91 99876 54321",
      location: "Ahmedabad, Gujarat",
      totalDonations: "₹18,500",
      lastDonation: "2024-03-10",
      category: "Individual",
      status: "Active"
    },
    { 
      id: "DNR004", 
      name: "TechCorp India", 
      email: "csr@techcorp.in", 
      phone: "+91 80 2345 6789",
      location: "Bangalore, Karnataka",
      totalDonations: "₹5,00,000",
      lastDonation: "2024-03-05",
      category: "Corporate",
      status: "Active"
    },
    { 
      id: "DNR005", 
      name: "Sunita Reddy", 
      email: "sunita.r@email.com", 
      phone: "+91 87654 32109",
      location: "Hyderabad, Telangana",
      totalDonations: "₹32,000",
      lastDonation: "2024-03-01",
      category: "Individual",
      status: "Active"
    },
  ];

  const categories = ["All", "Individual", "Corporate", "Trust", "NGO", "Temple Trust"];
  const stats = [
    { label: "Total Donors", value: "1,234", change: "+56 this month" },
    { label: "Active Donors", value: "987", change: "79.8% of total" },
    { label: "Corporate Donors", value: "45", change: "+12 this year" },
    { label: "Avg Donation/Donor", value: "₹8,500", change: "+15.3%" },
  ];

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900 dark:text-white">Donors Master</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Manage all your donors and their information</p>
        </div>
        <button className="inline-flex items-center px-4 py-2 bg-brand-600 text-white rounded-lg text-sm font-medium hover:bg-brand-700">
          <UserPlusIcon className="w-4 h-4 mr-2" />
          Add New Donor
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
            <p className="text-2xl font-semibold text-gray-900 dark:text-white mt-1">{stat.value}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">{stat.change}</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4">
        <div className="flex flex-col lg:flex-row gap-4">
          <div className="flex-1 relative">
            <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name, email, phone, or ID..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="flex flex-wrap gap-3">
            <select
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
            >
              <option value="all">All Categories</option>
              {categories.slice(1).map(cat => (
                <option key={cat} value={cat.toLowerCase()}>{cat}</option>
              ))}
            </select>

            <button className="p-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
              <FunnelIcon className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>
      </div>

      {/* Donors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {donors.map((donor) => (
          <div key={donor.id} className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 dark:text-brand-400 font-semibold text-lg">
                  {donor.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{donor.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{donor.id}</p>
                </div>
              </div>
              <span className="px-3 py-1 text-xs font-medium rounded-full bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400">
                {donor.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <EnvelopeIcon className="w-4 h-4 mr-2" />
                {donor.email}
              </div>
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <PhoneIcon className="w-4 h-4 mr-2" />
                {donor.phone}
              </div>
              <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                <MapPinIcon className="w-4 h-4 mr-2" />
                {donor.location}
              </div>
            </div>

            <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">Total Donations</span>
                <span className="font-semibold text-gray-900 dark:text-white">{donor.totalDonations}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-500 dark:text-gray-400 flex items-center">
                  <CalendarIcon className="w-4 h-4 mr-1" />
                  Last Donation
                </span>
                <span className="text-sm text-gray-600 dark:text-gray-300">{donor.lastDonation}</span>
              </div>
            </div>

            <div className="mt-4 flex justify-between items-center">
              <span className="text-xs px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
                {donor.category}
              </span>
              <div className="space-x-2">
                <button className="text-brand-600 hover:text-brand-800 dark:text-brand-400 dark:hover:text-brand-300 text-sm">View</button>
                <button className="text-gray-600 hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-300 text-sm">Edit</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DonorsMaster;