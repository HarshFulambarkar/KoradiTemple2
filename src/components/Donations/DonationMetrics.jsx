import React from 'react';
import { 
  CurrencyDollarIcon, 
  UsersIcon, 
  HeartIcon, 
  ChartBarIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon 
} from '@heroicons/react/24/outline';

const DonationMetrics = ({ timeRange }) => {
  const metrics = {
    today: {
      totalDonations: 125000,
      donors: 245,
      avgDonation: 510,
      recurringDonors: 89,
      targetProgress: 68,
      previousPeriod: 112000
    },
    week: {
      totalDonations: 845000,
      donors: 1560,
      avgDonation: 542,
      recurringDonors: 580,
      targetProgress: 72,
      previousPeriod: 790000
    },
    month: {
      totalDonations: 3250000,
      donors: 5890,
      avgDonation: 552,
      recurringDonors: 2150,
      targetProgress: 78,
      previousPeriod: 2980000
    },
    quarter: {
      totalDonations: 9850000,
      donors: 17200,
      avgDonation: 573,
      recurringDonors: 6450,
      targetProgress: 85,
      previousPeriod: 9120000
    },
    year: {
      totalDonations: 38500000,
      donors: 68400,
      avgDonation: 563,
      recurringDonors: 25800,
      targetProgress: 92,
      previousPeriod: 35200000
    }
  };

  const data = metrics[timeRange] || metrics.month;

  const calculateTrend = (current, previous) => {
    const change = ((current - previous) / previous) * 100;
    return {
      value: change.toFixed(1),
      isPositive: change > 0
    };
  };

  const formatCurrency = (value) => {
    if (value >= 10000000) return `₹${(value / 10000000).toFixed(1)}Cr`;
    if (value >= 100000) return `₹${(value / 100000).toFixed(1)}L`;
    if (value >= 1000) return `₹${(value / 1000).toFixed(1)}K`;
    return `₹${value}`;
  };

  const MetricCard = ({ title, value, icon: Icon, trend, subtitle, color }) => {
    const trendData = trend ? calculateTrend(data[trend.current], data[trend.previous]) : null;
    
    const colorClasses = {
      blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
      green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
      purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
      orange: 'bg-orange-50 dark:bg-orange-900/20 text-orange-600 dark:text-orange-400',
      pink: 'bg-pink-50 dark:bg-pink-900/20 text-pink-600 dark:text-pink-400',
    };

    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
              {typeof value === 'function' ? value() : value}
            </h3>
            {subtitle && (
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{subtitle}</p>
            )}
          </div>
          <div className={`p-3 rounded-lg ${colorClasses[color]}`}>
            <Icon className="w-6 h-6" />
          </div>
        </div>
        
        {trendData && (
          <div className="mt-4 flex items-center">
            {trendData.isPositive ? (
              <ArrowTrendingUpIcon className="w-4 h-4 text-green-500 mr-1" />
            ) : (
              <ArrowTrendingDownIcon className="w-4 h-4 text-red-500 mr-1" />
            )}
            <span className={`text-sm font-medium ${trendData.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {trendData.value}%
            </span>
            <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">vs last period</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      <MetricCard
        title="Total Donations"
        value={() => formatCurrency(data.totalDonations)}
        icon={CurrencyDollarIcon}
        trend={{ current: 'totalDonations', previous: 'previousPeriod' }}
        color="green"
        subtitle={`${data.donors} donors`}
      />
      
      <MetricCard
        title="Active Donors"
        value={data.donors}
        icon={UsersIcon}
        trend={{ current: 'donors', previous: 'previousPeriod' }}
        color="blue"
        subtitle={`Avg: ${formatCurrency(data.avgDonation)}`}
      />
      
      <MetricCard
        title="Recurring Donors"
        value={data.recurringDonors}
        icon={HeartIcon}
        trend={{ current: 'recurringDonors', previous: 'previousPeriod' }}
        color="purple"
        subtitle={`${((data.recurringDonors / data.donors) * 100).toFixed(1)}% of total`}
      />
      
      <MetricCard
        title="Target Progress"
        value={`${data.targetProgress}%`}
        icon={ChartBarIcon}
        color="orange"
        subtitle={`${formatCurrency(data.totalDonations)} raised`}
      />
    </div>
  );
};

export default DonationMetrics;