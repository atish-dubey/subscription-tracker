import React, { useState, useEffect } from 'react';
import { storage } from './utils/storage';
import Dashboard from './components/Dashboard';
import SubscriptionForm from './components/SubscriptionForm';
import SubscriptionList from './components/SubscriptionList';
import SearchFilter from './components/SearchFilter';
import ThemeToggle from './components/ThemeToggle';
import ExportData from './components/ExportData';
import { Plus, CreditCard } from 'lucide-react';

function App() {
  const [subscriptions, setSubscriptions] = useState([]);
  const [filteredSubscriptions, setFilteredSubscriptions] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSubscription, setEditingSubscription] = useState(null);
  const [theme, setTheme] = useState('light');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCriteria, setFilterCriteria] = useState({
    billingCycle: 'all',
    sortBy: 'name'
  });

  useEffect(() => {
    // Load subscriptions from localStorage
    const savedSubscriptions = storage.getSubscriptions();
    setSubscriptions(savedSubscriptions);
    setFilteredSubscriptions(savedSubscriptions);

    // Load theme
    const savedTheme = storage.getTheme();
    setTheme(savedTheme);
    document.documentElement.classList.toggle('dark', savedTheme === 'dark');
  }, []);

  useEffect(() => {
    // Apply filters and search
    let filtered = [...subscriptions];

    // Search filter
    if (searchTerm) {
      filtered = filtered.filter(sub =>
        sub.serviceName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        sub.planType.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Billing cycle filter
    if (filterCriteria.billingCycle !== 'all') {
      filtered = filtered.filter(sub => sub.billingCycle === filterCriteria.billingCycle);
    }

    // Sorting
    filtered.sort((a, b) => {
      switch (filterCriteria.sortBy) {
        case 'name':
          return a.serviceName.localeCompare(b.serviceName);
        case 'cost':
          return parseFloat(b.cost) - parseFloat(a.cost);
        case 'renewal':
          return new Date(a.nextRenewalDate) - new Date(b.nextRenewalDate);
        default:
          return 0;
      }
    });

    setFilteredSubscriptions(filtered);
  }, [subscriptions, searchTerm, filterCriteria]);

  const handleAddSubscription = (subscription) => {
    const newSubscription = {
      ...subscription,
      id: Date.now().toString(),
    };
    const updatedSubscriptions = [...subscriptions, newSubscription];
    setSubscriptions(updatedSubscriptions);
    storage.saveSubscriptions(updatedSubscriptions);
    setShowForm(false);
  };

  const handleEditSubscription = (subscription) => {
    const updatedSubscriptions = subscriptions.map(sub =>
      sub.id === subscription.id ? subscription : sub
    );
    setSubscriptions(updatedSubscriptions);
    storage.saveSubscriptions(updatedSubscriptions);
    setEditingSubscription(null);
    setShowForm(false);
  };

  const handleDeleteSubscription = (id) => {
    const updatedSubscriptions = subscriptions.filter(sub => sub.id !== id);
    setSubscriptions(updatedSubscriptions);
    storage.saveSubscriptions(updatedSubscriptions);
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    storage.saveTheme(newTheme);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-3">
              <CreditCard className="h-8 w-8 text-primary-600" />
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Subscription Tracker
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <ExportData subscriptions={subscriptions} />
              <ThemeToggle theme={theme} toggleTheme={toggleTheme} />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Dashboard */}
        <Dashboard subscriptions={subscriptions} />

        {/* Actions Bar */}
        <div className="mt-8 mb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <SearchFilter
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            filterCriteria={filterCriteria}
            setFilterCriteria={setFilterCriteria}
          />
          <button
            onClick={() => {
              setEditingSubscription(null);
              setShowForm(true);
            }}
            className="btn-primary flex items-center space-x-2"
          >
            <Plus className="h-5 w-5" />
            <span>Add Subscription</span>
          </button>
        </div>

        {/* Subscription Form Modal */}
        {showForm && (
          <SubscriptionForm
            subscription={editingSubscription}
            onSubmit={editingSubscription ? handleEditSubscription : handleAddSubscription}
            onCancel={() => {
              setShowForm(false);
              setEditingSubscription(null);
            }}
          />
        )}

        {/* Subscription List */}
        <SubscriptionList
          subscriptions={filteredSubscriptions}
          onEdit={(subscription) => {
            setEditingSubscription(subscription);
            setShowForm(true);
          }}
          onDelete={handleDeleteSubscription}
        />
      </main>
    </div>
  );
}

export default App;