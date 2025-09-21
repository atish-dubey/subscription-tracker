import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { calculateNextRenewal } from '../utils/calculations';
import { format } from 'date-fns';

const SubscriptionForm = ({ subscription, onSubmit, onCancel }) => {
  const [formData, setFormData] = useState({
    serviceName: '',
    planType: '',
    cost: '',
    billingCycle: 'monthly',
    startDate: format(new Date(), 'yyyy-MM-dd'),
    nextRenewalDate: '',
  });

  useEffect(() => {
    if (subscription) {
      setFormData(subscription);
    } else {
      // Calculate next renewal date for new subscriptions
      const nextRenewal = calculateNextRenewal(
        formData.startDate,
        formData.billingCycle
      );
      setFormData(prev => ({
        ...prev,
        nextRenewalDate: format(nextRenewal, 'yyyy-MM-dd'),
      }));
    }
  }, [subscription]);

  useEffect(() => {
    if (!subscription && formData.startDate && formData.billingCycle) {
      const nextRenewal = calculateNextRenewal(
        formData.startDate,
        formData.billingCycle
      );
      setFormData(prev => ({
        ...prev,
        nextRenewalDate: format(nextRenewal, 'yyyy-MM-dd'),
      }));
    }
  }, [formData.startDate, formData.billingCycle, subscription]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 animate-fade-in">
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl max-w-md w-full p-6 animate-slide-in">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            {subscription ? 'Edit Subscription' : 'Add New Subscription'}
          </h2>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500 dark:text-gray-400" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Service Name
            </label>
            <input
              type="text"
              name="serviceName"
              value={formData.serviceName}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="e.g., Netflix, Spotify, Hotstar"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Plan Type
            </label>
            <input
              type="text"
              name="planType"
              value={formData.planType}
              onChange={handleChange}
              required
              className="input-field"
              placeholder="e.g., Premium, Basic, Family"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Cost (₹)
              </label>
              <input
                type="number"
                name="cost"
                value={formData.cost}
                onChange={handleChange}
                required
                min="0"
                step="0.01"
                className="input-field"
                placeholder="499"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Billing Cycle
              </label>
              <select
                name="billingCycle"
                value={formData.billingCycle}
                onChange={handleChange}
                required
                className="input-field"
              >
                <option value="monthly">Monthly</option>
                <option value="annual">Annual</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Start Date
              </label>
              <input
                type="date"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                Next Renewal
              </label>
              <input
                type="date"
                name="nextRenewalDate"
                value={formData.nextRenewalDate}
                onChange={handleChange}
                required
                className="input-field"
              />
            </div>
          </div>

          <div className="flex space-x-3 pt-4">
            <button type="submit" className="btn-primary flex-1">
              {subscription ? 'Update' : 'Add'} Subscription
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SubscriptionForm;