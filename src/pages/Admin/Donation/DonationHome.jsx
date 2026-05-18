import React, { useState, useEffect } from 'react';
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import DonationMetrics from "../../../components/Donations/DonationMetrics";
import DonationTrendsChart from "../../../components/Donations/DonationTrendsChart";
import DonationSourcesChart from "../../../components/Donations/DonationSourcesChart";
import MonthlyDonationTarget from "../../../components/Donations/MonthlyDonationTarget";
import RecentDonations from "../../../components/Donations/RecentDonations";
import DonorDemographics from "../../../components/Donations/DonorDemographics";
import DonationStatistics from "../../../components/Donations/DonationStatistics";

export default function DonationHome() {
  const [timeRange, setTimeRange] = useState('month');

  return (
    <>
       <PageMeta
        title="Donation Management Dashboard | Koradi Temple"
        description="Manage and track temple Donation"
      />
      <PageBreadcrumb pageTitle="Donation Management Dashboard" />

      {/* Time Range Selector */}
      <div className="mb-4 flex justify-end">
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 bg-white dark:text-white"
        >
          <option value="today">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
      </div>

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* Metrics Cards - Left Side */}
        <div className="col-span-12 space-y-6 xl:col-span-7">
          <DonationMetrics timeRange={timeRange} />
          <DonationTrendsChart timeRange={timeRange} />
        </div>

        {/* Monthly Target - Right Side */}
        <div className="col-span-12 xl:col-span-5">
          <MonthlyDonationTarget />
        </div>

        {/* Statistics Chart - Full Width */}
        <div className="col-span-12">
          <DonationStatistics timeRange={timeRange} />
        </div>

        {/* Donor Demographics - Left Side */}
        <div className="col-span-12 xl:col-span-12">
          <DonorDemographics />
        </div>

        {/* Recent Donations & Sources - Right Side */}
        <div className="col-span-12 xl:col-span-5">
          <div className="grid grid-cols-1 space-y-6 gap-4 md:gap-6">
            <DonationSourcesChart />            
          </div>
          <div className="grid grid-cols-1 space-x-6 gap-4 md:gap-6">            
            <RecentDonations />
          </div>
        </div>
      </div>
    </>
  );
}