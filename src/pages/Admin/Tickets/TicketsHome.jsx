import React, { useState } from 'react';
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";
import TicketMetrics from "../../../components/Tickets/TicketMetrics";
import TicketTrendsChart from "../../../components/Tickets/TicketTrendsChart";
import TicketStatusDistribution from "../../../components/Tickets/TicketStatusDistribution";
import MonthlyTicketTarget from "../../../components/Tickets/MonthlyTicketTarget";
import RecentTickets from "../../../components/Tickets/RecentTickets";
import TicketCategoryStats from "../../../components/Tickets/TicketCategoryStats";
import AgentPerformance from "../../../components/Tickets/AgentPerformance";
import PriorityMatrix from "../../../components/Tickets/PriorityMatrix";

export default function TicketHome() {
  const [timeRange, setTimeRange] = useState('week');
  const [department, setDepartment] = useState('all');

  return (
    <>
      <PageMeta
        title="Ticket Management Dashboard | Koradi Temple"
        description="Manage and track support Tickets for Koradi Temple"
      />
      <PageBreadcrumb pageTitle="Ticket Management Dashboard" />
      
      {/* Filters */}
      <div className="mb-4 flex justify-end space-x-3">
        <select 
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
          className="px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 bg-white dark:text-white"
        >
          <option value="all">All Departments</option>
          <option value="prasadam">Prasadam</option>
          <option value="maintenance">Maintenance</option>
          <option value="donations">Donations</option>
          <option value="events">Events</option>
          <option value="security">Security</option>
        </select>
        
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 bg-white dark:text-white"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
        </select>
      </div>

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* Metrics Cards - Left Side */}
        <div className="col-span-12 space-y-12 xl:col-span-12">
          <TicketMetrics timeRange={timeRange} department={department} />         
        </div>


        <div className="col-span-12 xl:col-span-12">          
          <MonthlyTicketTarget />
        </div>
      
        <div className="col-span-12  xl:col-span-12">
          <TicketTrendsChart timeRange={timeRange} />          
        </div>

     

        {/* Statistics Charts - Full Width */}
        <div className="col-span-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <TicketStatusDistribution />
            <PriorityMatrix />
          </div>
        </div>

        {/* Recent Tickets & Performance */}
        <div className="col-span-12 xl:col-span-7">
          <RecentTickets />
        </div>

        <div className="col-span-12 xl:col-span-5">
          <AgentPerformance />
        </div>

        {/* Category Stats */}
        <div className="col-span-12">
          <TicketCategoryStats />
        </div>
      </div>
    </>
  );
}