import React, { useEffect, useState } from 'react';
import { fetchPredictions, fetchNotifications } from '../services/domoApi';
import { Bell, Calendar, AlertTriangle } from 'lucide-react';

const PredictionLog = () => {
  const [activeTab, setActiveTab] = useState('predictions');
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        let result;
        if (activeTab === 'predictions') {
          result = await fetchPredictions(100);
        } else {
          result = await fetchNotifications(100);
        }
        setData(result || []);
      } catch (err) {
        console.error('Error loading data:', err);
        setData([]);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [activeTab]);

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'purchased':
        return <span className="px-2 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">Purchased</span>;
      case 'sent':
        return <span className="px-2 py-1 bg-blue-100 text-blue-700 rounded-full text-xs font-bold">Sent</span>;
      case 'clicked':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 rounded-full text-xs font-bold">Clicked</span>;
      case 'ignored':
        return <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-bold">Ignored</span>;
      default:
        return <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">Pending</span>;
    }
  };

  return (
    <div className="p-6">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Prediction & Notification Logs</h1>
        <p className="text-gray-500 mt-1">Track AI reorder predictions and automated reminders.</p>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6">
        <button
          onClick={() => setActiveTab('predictions')}
          className={`px-6 py-3 font-medium text-sm transition-colors relative ${
            activeTab === 'predictions' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <Calendar size={16} />
            Reorder Predictions
          </div>
          {activeTab === 'predictions' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>}
        </button>
        <button
          onClick={() => setActiveTab('notifications')}
          className={`px-6 py-3 font-medium text-sm transition-colors relative ${
            activeTab === 'notifications' ? 'text-blue-600' : 'text-gray-500 hover:text-gray-700'
          }`}
        >
          <div className="flex items-center gap-2">
            <Bell size={16} />
            Notification History
          </div>
          {activeTab === 'notifications' && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600"></div>}
        </button>
      </div>

      {/* Table Container */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="p-20 text-center">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-500 font-medium">Loading {activeTab}...</p>
          </div>
        ) : data.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50 border-b border-gray-100">
                  {Object.keys(data[0]).map((key) => (
                    <th key={key} className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {key.replace(/_/g, ' ')}
                    </th>
                  ))}
                  {activeTab === 'notifications' && <th className="px-6 py-4 text-xs font-semibold text-gray-400 uppercase tracking-wider text-right">Actions</th>}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {data.map((row, idx) => (
                  <tr key={idx} className="hover:bg-gray-50 transition-colors">
                    {Object.entries(row).map(([key, val], i) => (
                      <td key={i} className="px-6 py-4 text-sm text-gray-600">
                        {key === 'status' ? getStatusBadge(val) : String(val)}
                      </td>
                    ))}
                    {activeTab === 'notifications' && (
                      <td className="px-6 py-4 text-right">
                        <button className="text-xs font-bold text-blue-600 hover:underline">Resend</button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="p-20 text-center">
            <div className="bg-gray-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <AlertTriangle className="text-gray-300" size={32} />
            </div>
            <p className="text-gray-500 font-medium">No {activeTab} found in the system.</p>
            <p className="text-xs text-gray-400 mt-2">Domo data connection is active, but the dataset appears empty.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default PredictionLog;
