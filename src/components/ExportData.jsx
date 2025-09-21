import React from 'react';
import { Download } from 'lucide-react';

const ExportData = ({ subscriptions }) => {
  const exportToJSON = () => {
    const dataStr = JSON.stringify(subscriptions, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `subscriptions_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const exportToCSV = () => {
    const headers = ['Service Name', 'Plan Type', 'Cost', 'Billing Cycle', 'Start Date', 'Next Renewal'];
    const csvContent = [
      headers.join(','),
      ...subscriptions.map(sub => [
        sub.serviceName,
        sub.planType,
        sub.cost,
        sub.billingCycle,
        sub.startDate,
        sub.nextRenewalDate
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    const url = URL.createObjectURL(blob);
    
    link.setAttribute('href', url);
    link.setAttribute('download', `subscriptions_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="relative group">
      <button
        className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
        aria-label="Export data"
      >
        <Download className="h-5 w-5 text-gray-600 dark:text-gray-400" />
      </button>
      
      <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
        <button
          onClick={exportToJSON}
          className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-t-lg transition-colors"
        >
          <span className="text-sm text-gray-700 dark:text-gray-300">Export as JSON</span>
        </button>
        <button
          onClick={exportToCSV}
          className="w-full text-left px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-b-lg transition-colors"
        >
          <span className="text-sm text-gray-700 dark:text-gray-300">Export as CSV</span>
        </button>
      </div>
    </div>
  );
};

export default ExportData;