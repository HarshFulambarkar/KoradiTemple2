import React, { useState, useEffect } from 'react';
import PageMeta from '../../../components/common/PageMeta';
import PageBreadcrumb from '../../../components/common/PageBreadCrumb';
import ComponentCard from '../../../components/common/ComponentCard';
import StatsCard from '../../../components/common/StatsCard';
import StockOverviewChart from '../../../components/Inventory/StockOverviewChart';
import CategoryDistribution from '../../../components/Inventory/CategoryDistribution';
import StockMovementChart from '../../../components/Inventory/StockMovementChart';
import TopSellingItems from '../../../components/Inventory/TopSellingItems';
import LocationStockMap from '../../../components/Inventory/LocationStockMap';
import StockAlertsList from '../../../components/Inventory/StockAlertsList';
import InventoryHeatMap from '../../../components/Inventory/InventoryHeatMap';
import RecentTransactions from '../../../components/Inventory/RecentTransactions';
import StockValueChart from '../../../components/Inventory/StockValueChart';
import ExpiryAlert from '../../../components/Inventory/ExpiryAlert';

const InventoryHome = () => {
  const [stats, setStats] = useState({
    totalItems: 0,
    totalValue: 0,
    lowStock: 0,
    todayMovements: 0,
    totalCategories: 0,
    expiringSoon: 0,
    avgTurnover: 0,
    pendingOrders: 0
  });

  const [loading, setLoading] = useState(true);
  const [timeRange, setTimeRange] = useState('week');

  useEffect(() => {
    fetchInventoryStats();
  }, [timeRange]);

  const fetchInventoryStats = async () => {
    setLoading(true);
    try {
      // Simulate API call - replace with actual API
      setTimeout(() => {
        setStats({
          totalItems: 15420,
          totalValue: 2850000,
          lowStock: 23,
          todayMovements: 156,
          totalCategories: 45,
          expiringSoon: 12,
          avgTurnover: 78,
          pendingOrders: 8
        });
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching stats:', error);
      setLoading(false);
    }
  };

  return (
    <>
      <PageMeta title="Inventory Dashboard | Koradi Temple" />
      <PageBreadcrumb pageTitle="Inventory Dashboard" />
      
      {/* Time Range Selector */}
      <div className="mb-4 flex justify-end">
        <select 
          value={timeRange}
          onChange={(e) => setTimeRange(e.target.value)}
          className="px-4 py-2 border rounded-lg dark:bg-gray-800 dark:border-gray-700"
        >
          <option value="day">Today</option>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
          <option value="year">This Year</option>
        </select>
      </div>

      {/* Stats Cards Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-4">
        <StatsCard 
          title="Total Items" 
          value={stats.totalItems.toLocaleString()}
          icon="box"
          color="blue"
          trend="+12.5%"
          trendUp={true}
        />
        <StatsCard 
          title="Stock Value" 
          value={`₹${stats.totalValue.toLocaleString()}`}
          icon="currency"
          color="green"
          trend="+8.2%"
          trendUp={true}
        />
        <StatsCard 
          title="Low Stock Alerts" 
          value={stats.lowStock}
          icon="alert"
          color="red"
          trend="-5"
          trendUp={false}
        />
        <StatsCard 
          title="Today's Movements" 
          value={stats.todayMovements}
          icon="movement"
          color="purple"
          trend="+23"
          trendUp={true}
        />
      </div>

      {/* Additional Stats Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-4">
        <StatsCard 
          title="Categories" 
          value={stats.totalCategories}
          icon="category"
          color="indigo"
        />
        <StatsCard 
          title="Expiring Soon" 
          value={stats.expiringSoon}
          icon="expiry"
          color="orange"
        />
        <StatsCard 
          title="Avg Turnover (Days)" 
          value={stats.avgTurnover}
          icon="turnover"
          color="teal"
          suffix="days"
        />
        <StatsCard 
          title="Pending Orders" 
          value={stats.pendingOrders}
          icon="orders"
          color="pink"
        />
      </div>

      {/* Charts Row 1 - Overview and Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <ComponentCard title="Stock Overview">
          <StockOverviewChart timeRange={timeRange} />
        </ComponentCard>
        
        <ComponentCard title="Category Distribution">
          <CategoryDistribution />
        </ComponentCard>
      </div>

      {/* Charts Row 2 - Stock Movement and Heat Map */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <ComponentCard title="Stock Movement Analysis">
          <StockMovementChart timeRange={timeRange} />
        </ComponentCard>
        
        <ComponentCard title="Inventory Heat Map">
          <InventoryHeatMap />
        </ComponentCard>
      </div>

      {/* Charts Row 3 - Top Items and Stock Value */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <ComponentCard title="Top Selling Items">
          <TopSellingItems />
        </ComponentCard>
        
        <ComponentCard title="Stock Value Trend">
          <StockValueChart timeRange={timeRange} />
        </ComponentCard>
      </div>

      {/* Charts Row 4 - Location and Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-4">
        <div className="lg:col-span-2">
          <ComponentCard title="Location-wise Stock Distribution">
            <LocationStockMap />
          </ComponentCard>
        </div>
        
        <div className="lg:col-span-1">
          <ComponentCard title="Stock Alerts">
            <StockAlertsList />
          </ComponentCard>
        </div>
      </div>

      {/* Charts Row 5 - Transactions and Expiry */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        <ComponentCard title="Recent Transactions">
          <RecentTransactions />
        </ComponentCard>
        
        <ComponentCard title="Expiry Alerts">
          <ExpiryAlert />
        </ComponentCard>
      </div>
    </>
  );
};

export default InventoryHome;