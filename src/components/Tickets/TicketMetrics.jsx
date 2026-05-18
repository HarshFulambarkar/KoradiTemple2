import React from 'react';
import { 
  TicketIcon, 
  ClockIcon, 
  CheckCircleIcon,
  ExclamationTriangleIcon,
  ArrowTrendingUpIcon,
  ArrowTrendingDownIcon,
  CurrencyRupeeIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline';

const TicketMetrics = ({ timeRange, department }) => {
  const metrics = {
    today: {
      new: 45,
      processing: 28,
      completed: 62,
      cancelled: 8,
      revenue: '₹1,25,000',
      avgTime: '4.5m',
      satisfaction: 96,
      previousPeriod: {
        new: 38,
        completed: 52,
        revenue: '₹1,10,000'
      }
    },
    week: {
      new: 245,
      processing: 128,
      completed: 312,
      cancelled: 42,
      revenue: '₹8,50,000',
      avgTime: '5.2m',
      satisfaction: 94,
      previousPeriod: {
        new: 210,
        completed: 280,
        revenue: '₹7,80,000'
      }
    },
    month: {
      new: 980,
      processing: 245,
      completed: 1120,
      cancelled: 158,
      revenue: '₹32,50,000',
      avgTime: '5.8m',
      satisfaction: 93,
      previousPeriod: {
        new: 890,
        completed: 1020,
        revenue: '₹28,00,000'
      }
    }
  };

  const data = metrics[timeRange] || metrics.week;

  const calculateTrend = (current, previous) => {
    const currentVal = typeof current === 'string' ? 
      parseInt(current.replace(/[^0-9]/g, '')) : current;
    const previousVal = typeof previous === 'string' ? 
      parseInt(previous.replace(/[^0-9]/g, '')) : previous;
    
    const change = ((currentVal - previousVal) / previousVal) * 100;
    return {
      value: change.toFixed(1),
      isPositive: change > 0
    };
  };

  const MetricCard = ({ title, value, icon: Icon, trend, color, subtitle }) => {
    const trendData = trend ? calculateTrend(data[trend.current], data.previousPeriod[trend.previous]) : null;
    
    const colorClasses = {
      blue: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400',
      yellow: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400',
      green: 'bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400',
      red: 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400',
      purple: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600 dark:text-purple-400',
      indigo: 'bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400',
    };

    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl p-4 md:p-5 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs md:text-sm text-gray-500 dark:text-gray-400 mb-0.5 md:mb-1">{title}</p>
            <h3 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">{value}</h3>
            {subtitle && <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5 md:mt-1">{subtitle}</p>}
          </div>
          <div className={`p-2 md:p-2.5 rounded-lg ${colorClasses[color]}`}>
            <Icon className="w-4 h-4 md:w-5 md:h-5" />
          </div>
        </div>
        
        {trendData && (
          <div className="mt-2 md:mt-3 flex items-center flex-wrap gap-1">
            {trendData.isPositive ? (
              <ArrowTrendingUpIcon className="w-3 h-3 md:w-3.5 md:h-3.5 text-green-500" />
            ) : (
              <ArrowTrendingDownIcon className="w-3 h-3 md:w-3.5 md:h-3.5 text-red-500" />
            )}
            <span className={`text-xs md:text-sm font-medium ${trendData.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              {trendData.value}%
            </span>
            <span className="text-xs md:text-sm text-gray-500 dark:text-gray-400">vs last period</span>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
      <MetricCard
        title="New Bookings"
        value={data.new}
        icon={TicketIcon}
        trend={{ current: 'new', previous: 'new' }}
        color="blue"
        subtitle={`${data.processing} processing`}
      />
      
      <MetricCard
        title="Completed"
        value={data.completed}
        icon={CheckCircleIcon}
        trend={{ current: 'completed', previous: 'completed' }}
        color="green"
        subtitle={`${data.cancelled} cancelled`}
      />
      
      <MetricCard
        title="Total Revenue"
        value={data.revenue}
        icon={CurrencyRupeeIcon}
        trend={{ current: 'revenue', previous: 'revenue' }}
        color="purple"
        subtitle={`Avg time: ${data.avgTime}`}
      />
      
      <MetricCard
        title="Customer Satisfaction"
        value={`${data.satisfaction}%`}
        icon={UserGroupIcon}
        color="indigo"
        subtitle="Based on feedback"
      />
    </div>
  );
};

export default TicketMetrics;