import React, { useState } from 'react';
import PageMeta from "../../../components/common/PageMeta";
import PageBreadcrumb from "../../../components/common/PageBreadCrumb";
import AssetsMetrics from "../../../components/Assets/AssetsMetrics";
import AssetsCategoryChart from "../../../components/Assets/AssetsCategoryChart";
import AssetsStatusDistribution from "../../../components/Assets/AssetsStatusDistribution";
import AssetsValueChart from "../../../components/Assets/AssetsValueChart";
import RecentAssets from "../../../components/Assets/RecentAssets";
import AssetsLocationMap from "../../../components/Assets/AssetsLocationMap";
import AssetsDepreciationChart from "../../../components/Assets/AssetsDepreciationChart";
import MaintenanceSchedule from "../../../components/Assets/MaintenanceSchedule";

export default function AssetsHome() {
  const [timeRange, setTimeRange] = useState('month');
  const [category, setCategory] = useState('all');

  return (
    <>
      <PageMeta
        title="Assets Management Dashboard | Koradi Temple"
        description="Manage and track temple Assets and equipment"
      />
      <PageBreadcrumb pageTitle="Assets Management Dashboard" />
      
      {/* Filters */}
      <div className="mb-4 flex justify-end space-x-3">
        <select 
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 bg-white dark:text-white"
        >
          <option value="all">All Categories</option>
          <option value="furniture">Furniture</option>
          <option value="electronics">Electronics</option>
          <option value="vehicles">Vehicles</option>
          <option value="idols">Idols/Deities</option>
          <option value="equipment">Equipment</option>
        </select>
        
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700 bg-white dark:text-white"
        >
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
      </div>

      <div className="grid grid-cols-12 gap-4 md:gap-6">
        {/* Metrics Cards */}
        <div className="col-span-12">
          <AssetsMetrics category={category} />
        </div>

        {/* Charts Row 1 */}
        <div className="col-span-12 lg:col-span-6">
          <AssetsCategoryChart />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <AssetsStatusDistribution />
        </div>

        {/* Charts Row 2 */}
        <div className="col-span-12 lg:col-span-5">
          <AssetsValueChart timeRange={timeRange} />
        </div>

        <div className="col-span-12 lg:col-span-7">
          <AssetsLocationMap />
        </div>

        {/* Charts Row 3 */}
        <div className="col-span-12 lg:col-span-6">
          <AssetsDepreciationChart />
        </div>

        <div className="col-span-12 lg:col-span-6">
          <MaintenanceSchedule />
        </div>

        {/* Recent Assets */}
        <div className="col-span-12">
          <RecentAssets />
        </div>
      </div>
    </>
  );
}