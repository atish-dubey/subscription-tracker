import React from 'react';
import { Edit, Trash2, AlertCircle, Calendar, DollarSign, CreditCard } from 'lucide-react';
import { getDaysUntilRenewal } from '../utils/calculations';
import { format } from 'date-fns';

const SubscriptionList = ({ subscriptions, onEdit, onDelete }) => {
  const formatCurrency = (amount) => {
    return `₹${parseFloat(amount).toLocaleString('en-IN')}`;
  };

  const getRenewalBadge = (daysUntil) => {
    if (daysUntil < 0) {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full">
          Expired
        </span>
      );
    } else if (daysUntil <= 3) {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-full flex items-center">
          <AlertCircle className="h-3 w-3 mr-1" />
          {daysUntil} days
        </span>
      );
    } else if (daysUntil <= 7) {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400 rounded-full">
          {daysUntil} days
        </span>
      );
    } else {
      return (
        <span className="px-2 py-1 text-xs font-medium bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full">
          {daysUntil} days
        </span>
      );
    }
  };

  if (subscriptions.length === 0) {
    return (
      <div className="text-center py-12">
        <CreditCard className="h-16 w-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
          No subscriptions yet
        </h3>
        <p className="text-gray-500 dark:text-gray-400">
          Start by adding your first subscription to track your expenses.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Mobile Card View */}
      <div className="lg:hidden space-y-4">
        {subscriptions.map((subscription) => {
          const daysUntil = getDaysUntilRenewal(subscription.nextRenewalDate);
          
          return (
            <div key={subscription.id} className="card">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {subscription.serviceName}
                  </h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    {subscription.planType}
                  </p>
                </div>
                {getRenewalBadge(daysUntil)}
              </div>

              <div className="space-y-2 mb-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Cost</span>
                  <span className="font-medium text-gray-900 dark:text-white">
                    {formatCurrency(subscription.cost)} / {subscription.billingCycle}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Next Renewal</span>
                  <span className="text-sm text-gray-900 dark:text-white">
                    {format(new Date(subscription.nextRenewalDate), 'dd MMM yyyy')}
                  </span>
                </div>
              </div>

              <div className="flex space-x-2">
                <button
                  onClick={() => onEdit(subscription)}
                  className="flex-1 btn-secondary text-sm"
                >
                  <Edit className="h-4 w-4 inline mr-1" />
                  Edit
                </button>
                <button
                  onClick={() => {
                    if (confirm('Are you sure you want to delete this subscription?')) {
                      onDelete(subscription.id);
                    }
                  }}
                  className="flex-1 btn-secondary text-sm text-red-600 dark:text-red-400"
                >
                  <Trash2 className="h-4 w-4 inline mr-1" />
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Desktop Table View */}
      <div className="hidden lg:block card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Service
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Plan
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Cost
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Billing
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Next Renewal
                </th>
                <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Status
                </th>
                <th className="text-right py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {subscriptions.map((subscription) => {
                const daysUntil = getDaysUntilRenewal(subscription.nextRenewalDate);
                
                return (
                  <tr
                    key={subscription.id}
                    className="border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <td className="py-4 px-4">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {subscription.serviceName}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-600 dark:text-gray-400">
                      {subscription.planType}
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-medium text-gray-900 dark:text-white">
                        {formatCurrency(subscription.cost)}
                      </span>
                    </td>
                    <td className="py-4 px-4 text-gray-600 dark:text-gray-400">
                      {subscription.billingCycle}
                    </td>
                    <td className="py-4 px-4 text-gray-600 dark:text-gray-400">
                      {format(new Date(subscription.nextRenewalDate), 'dd MMM yyyy')}
                    </td>
                    <td className="py-4 px-4">
                      {getRenewalBadge(daysUntil)}
                    </td>
                    <td className="py-4 px-4">
                      <div className="flex justify-end space-x-2">
                        <button
                          onClick={() => onEdit(subscription)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
                        >
                          <Edit className="h-4 w-4 text-gray-600 dark:text-gray-400" />
                        </button>
                        <button
                          onClick={() => {
                            if (confirm('Are you sure you want to delete this subscription?')) {
                              onDelete(subscription.id);
                            }
                          }}
                          className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                        >
                          <Trash2 className="h-4 w-4 text-red-600 dark:text-red-400" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionList;