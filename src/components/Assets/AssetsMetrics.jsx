import React from 'react';
import { 
  CubeIcon, 
  CurrencyRupeeIcon,
  WrenchScrewdriverIcon,
  ExclamationCircleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon 
} from '@heroicons/react/24/outline';

const AssetsMetrics = ({ category }) => {
  const metrics = {
    total: 1250,
    totalValue: 87500000,
    depreciatedValue: 65400000,
    underMaintenance: 45,
    needsAttention: 28,
    categories: 12,
    locations: 8,
    averageAge: 4.5
  };

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(2)} Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(2)} L`;
    return `₹${value.toLocaleString()}`;
  };

  const MetricCard = ({ title, value, icon: Icon, color, subtitle, trend }) => (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
          {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>}
        </div>
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon className="w-6 h-6" />
        </div>
      </div>
      {trend && (
        <div className="mt-4 flex items-center">
          {trend.isPositive ? (
            <ArrowTrendingUpIcon className="w-4 h-4 text-green-500 mr-1" />
          ) : (
            <ArrowTrendingDownIcon className="w-4 h-4 text-red-500 mr-1" />
          )}
          <span className={`text-sm font-medium ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {trend.value}%
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">{trend.label}</span>
        </div>
      )}
    </div>
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Total Assets"
        value={metrics.total}
        icon={CubeIcon}
        color="bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
        subtitle={`${metrics.categories} categories`}
        trend={{ value: '+5.2', isPositive: true, label: 'vs last month' }}
      />
      
      <MetricCard
        title="Total Value"
        value={formatCurrency(metrics.totalValue)}
        icon={CurrencyRupeeIcon}
        color="bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400"
        subtitle={`Current: ${formatCurrency(metrics.depreciatedValue)}`}
        trend={{ value: '-2.1', isPositive: false, label: 'depreciation' }}
      />
      
      <MetricCard
        title="Under Maintenance"
        value={metrics.underMaintenance}
        icon={WrenchScrewdriverIcon}
        color="bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400"
        subtitle={`${((metrics.underMaintenance/metrics.total)*100).toFixed(1)}% of total`}
      />
      
      <MetricCard
        title="Needs Attention"
        value={metrics.needsAttention}
        icon={ExclamationCircleIcon}
        color="bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400"
        subtitle={`Avg age: ${metrics.averageAge} years`}
      />
    </div>
  );
};

export default AssetsMetrics;