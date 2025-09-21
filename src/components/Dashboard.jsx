import React from 'react';
import { 
  DollarSign, 
  Calendar, 
  TrendingUp, 
  AlertCircle,
  CreditCard,
  Clock
} from 'lucide-react';
import { 
  calculateMonthlySpend, 
  calculateAnnualSpend, 
  getUpcomingRenewals 
} from '../utils/calculations';

const Dashboard = ({ subscriptions }) => {
  const monthlySpend = calculateMonthlySpend(subscriptions);
  const annualSpend = calculateAnnualSpend(subscriptions);
  const upcomingRenewals = getUpcomingRenewals(subscriptions, 7);
  const urgentRenewals = getUpcomingRenewals(subscriptions, 3);

  const stats = [
    {
      title: 'Monthly Spend',
      value: `₹${monthlySpend.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
      icon: DollarSign,
      color: 'bg-blue-500',
      lightBg: 'bg-blue-50',
      darkBg: 'dark:bg-blue-900/20',
    },
    {
      title: 'Annual Spend',
      value: `₹${annualSpend.toLocaleString('en-IN', { maximumFractionDigits: 2 })}`,
      icon: TrendingUp,
      color: 'bg-green-500',
      lightBg: 'bg-green-50',
      darkBg: 'dark:bg-green-900/20',
    },
    {
      title: 'Active Subscriptions',
      value: subscriptions.length,
      icon: CreditCard,
      color: 'bg-purple-500',
      lightBg: 'bg-purple-50',
      darkBg: 'dark:bg-purple-900/20',
    },
    {
      title: 'Upcoming Renewals',
      value: upcomingRenewals.length,
      icon: Clock,
      color: urgentRenewals.length > 0 ? 'bg-red-500' : 'bg-yellow-500',
      lightBg: urgentRenewals.length > 0 ? 'bg-red-50' : 'bg-yellow-50',
      darkBg: urgentRenewals.length > 0 ? 'dark:bg-red-900/20' : 'dark:bg-yellow-900/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 animate-fade-in">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="card hover:scale-105 transition-transform duration-200"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {stat.title}
              </p>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-2">
                {stat.value}
              </p>
            </div>
            <div className={`p-3 rounded-lg ${stat.lightBg} ${stat.darkBg}`}>
              <stat.icon className={`h-6 w-6 ${stat.color.replace('bg-', 'text-')}`} />
            </div>
          </div>
          {stat.title === 'Upcoming Renewals' && urgentRenewals.length > 0 && (
            <div className="mt-3 flex items-center text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4 mr-1" />
              <span className="text-xs font-medium">
                {urgentRenewals.length} within 3 days
              </span>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default Dashboard;