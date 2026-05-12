import React, { useEffect, useState } from 'react';
import { fetchDashboardKPIs, fetchPredictions } from '../services/domoApi';
import { Bell, ShoppingCart, TrendingUp, ArrowUpRight, ArrowDownRight, Zap } from 'lucide-react';

const Dashboard = () => {
  const [loading, setLoading] = useState(true);
  const [kpis, setKpis] = useState(null);
  const [recentPredictions, setRecentPredictions] = useState([]);

  useEffect(() => {
    async function loadDashboard() {
      setLoading(true);
      try {
        const [kpiData, predictionData] = await Promise.all([
          fetchDashboardKPIs(),
          fetchPredictions(5)
        ]);
        setKpis(kpiData);
        setRecentPredictions(predictionData || []);
      } catch (err) {
        console.error("Dashboard Load Error:", err);
      } finally {
        setLoading(false);
      }
    }
    loadDashboard();
  }, []);

  if (loading) {
    return (
      <div className="p-12 text-center animate-pulse">
        <div className="h-48 bg-gray-100 rounded-3xl mb-8"></div>
        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="h-32 bg-gray-100 rounded-2xl"></div>
          <div className="h-32 bg-gray-100 rounded-2xl"></div>
          <div className="h-32 bg-gray-100 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Header section */}
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Smart Reorder Dashboard</h1>
          <p className="text-gray-500 mt-1 font-medium italic">Retail AI Automation Intelligence</p>
        </div>
        <div className="bg-indigo-50 border border-indigo-100 px-4 py-2 rounded-2xl flex items-center gap-2">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
          <span className="text-indigo-700 text-sm font-bold uppercase tracking-wider">Live System Feed</span>
        </div>
      </div>

      {/* KPI Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Reminders" 
          value={kpis?.totalReminders || 0} 
          icon={<Bell className="text-blue-600" />} 
          trend="+12%" 
          color="blue" 
        />
        <StatCard 
          title="Conversion Rate" 
          value={`${kpis?.conversionRate || 0}%`} 
          icon={<TrendingUp className="text-emerald-600" />} 
          trend="+4.3%" 
          color="emerald" 
        />
        <StatCard 
          title="Click Rate" 
          value={`${kpis?.clickRate || 0}%`} 
          icon={<Zap className="text-amber-600" />} 
          trend="-0.8%" 
          color="amber" 
          isNegative={true}
        />
        <StatCard 
          title="Orders Secured" 
          value={kpis?.purchasedCount || 0} 
          icon={<ShoppingCart className="text-purple-600" />} 
          trend="+18" 
          color="purple" 
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Chart / Visualization */}
        <div className="lg:col-span-2 bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100/50">
          <div className="flex justify-between items-start mb-10">
            <div>
              <h3 className="text-xl font-bold text-gray-800">Conversion Funnel</h3>
              <p className="text-sm text-gray-500 font-medium">From Reminder Sent to Purchase Completed</p>
            </div>
          </div>
          <FunnelVisual 
            sent={kpis?.sentReminders || 0} 
            clicked={kpis?.clickedCount || 0} 
            purchased={kpis?.purchasedCount || 0} 
          />
        </div>

        {/* Action Center */}
        <div className="bg-gray-900 p-8 rounded-[2rem] text-white shadow-2xl shadow-indigo-200">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Zap size={20} className="text-yellow-400 fill-yellow-400" />
            Active Insights
          </h3>
          <div className="space-y-6">
            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors group">
              <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-1">Top Performer</p>
              <p className="text-lg font-bold group-hover:text-indigo-300 transition-colors">Coffee Beans (1kg)</p>
              <div className="flex items-center gap-1 text-xs text-gray-400 mt-2">
                <ArrowUpRight size={12} className="text-emerald-400" />
                <span className="text-emerald-400 font-bold">92%</span> reorder probability
              </div>
            </div>
            
            <div className="p-4 bg-white/10 rounded-2xl border border-white/10 hover:bg-white/15 transition-colors group border-l-4 border-l-amber-500">
              <p className="text-xs font-bold text-amber-300 uppercase tracking-widest mb-1">At Risk Segement</p>
              <p className="text-lg font-bold group-hover:text-amber-300 transition-colors">Subscription Churn</p>
              <p className="text-xs text-gray-400 mt-2">8 customers haven't replied to last 3 reminders.</p>
            </div>
          </div>
          
          <button className="w-full mt-10 py-4 bg-white text-gray-900 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-50 transition-all transform active:scale-95 shadow-xl shadow-white/10">
            Generate Report
          </button>
        </div>
      </div>

      {/* Recent Predictions Table */}
      <div className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-xl shadow-gray-100/50">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-bold text-gray-800">Top Upcoming Reorders</h3>
          <button className="text-sm font-bold text-indigo-600 hover:text-indigo-800 transition-colors">View All Predictions</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Customer</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Product</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Predicted Date</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider">Confidence</th>
                <th className="pb-4 text-xs font-bold text-gray-400 uppercase tracking-wider text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {recentPredictions.map((row, i) => (
                <tr key={i} className="group hover:bg-gray-50/50 transition-colors">
                  <td className="py-4 text-sm font-bold text-gray-700">{row.customer_name || 'Customer #'+(i+1)}</td>
                  <td className="py-4 text-sm text-gray-600">{row.product_name || 'System Product'}</td>
                  <td className="py-4 text-sm text-gray-600 font-mono">{row.predicted_date || '2026-04-20'}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                       <div className="w-16 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div className="h-full bg-indigo-500 rounded-full" style={{ width: '85%' }}></div>
                       </div>
                       <span className="text-xs font-bold text-gray-500">85%</span>
                    </div>
                  </td>
                  <td className="py-4 text-right">
                    <span className="px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-bold">Scheduled</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, trend, color, isNegative }) => {
  const colorMap = {
    blue: 'bg-blue-50 border-blue-100 text-blue-600',
    emerald: 'bg-emerald-50 border-emerald-100 text-emerald-600',
    amber: 'bg-amber-50 border-amber-100 text-amber-600',
    purple: 'bg-purple-50 border-purple-100 text-purple-600',
  };

  return (
    <div className="bg-white p-6 rounded-[1.5rem] border border-gray-50 shadow-lg shadow-gray-100/40 relative overflow-hidden group hover:shadow-xl hover:translate-y-[-2px] transition-all duration-300">
      <div className={`absolute top-0 right-0 w-24 h-24 -mr-8 -mt-8 opacity-5 rounded-full ${colorMap[color].split(' ')[0]} group-hover:scale-150 transition-transform duration-700`}></div>
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${colorMap[color].split(' ')[0]} border ${colorMap[color].split(' ')[1]}`}>
          {icon}
        </div>
        <div className={`flex items-center gap-0.5 text-xs font-black ${isNegative ? 'text-rose-500' : 'text-emerald-500'}`}>
          {isNegative ? <ArrowDownRight size={14} /> : <ArrowUpRight size={14} />}
          {trend}
        </div>
      </div>
      <div>
        <p className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">{title}</p>
        <p className="text-3xl font-black text-gray-900">{value}</p>
      </div>
    </div>
  );
};

const FunnelVisual = ({ sent, clicked, purchased }) => {
  const getWidth = (val, max) => (max > 0 ? (val / max) * 100 : 0);

  return (
    <div className="space-y-6 mt-4">
      <FunnelBar label="Reminders Sent" value={sent} percent={100} color="indigo" />
      <FunnelBar label="Emails Clicked" value={clicked} percent={getWidth(clicked, sent).toFixed(0)} color="amber" width={`${getWidth(clicked, sent)}%`} />
      <FunnelBar label="Purchase Completed" value={purchased} percent={getWidth(purchased, sent).toFixed(0)} color="emerald" width={`${getWidth(purchased, sent)}%`} />
      
      <div className="pt-6 border-t border-gray-50 mt-10">
         <div className="flex justify-between items-center bg-gray-50 p-6 rounded-2xl">
            <div className="text-center">
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Click Through</p>
               <p className="text-xl font-black text-gray-800">{getWidth(clicked, sent).toFixed(1)}%</p>
            </div>
            <div className="w-px h-10 bg-gray-200"></div>
            <div className="text-center">
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Conversion</p>
               <p className="text-xl font-black text-gray-800">{getWidth(purchased, sent).toFixed(1)}%</p>
            </div>
            <div className="w-px h-10 bg-gray-200"></div>
            <div className="text-center">
               <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Drop-off</p>
               <p className="text-xl font-black text-rose-500">{(100 - getWidth(purchased, sent)).toFixed(1)}%</p>
            </div>
         </div>
      </div>
    </div>
  );
};

const FunnelBar = ({ label, value, percent, color, width = '100%' }) => {
  const colors = {
    indigo: 'bg-indigo-500 from-indigo-500 to-indigo-600 shadow-indigo-200',
    amber: 'bg-amber-400 from-amber-400 to-amber-500 shadow-amber-100',
    emerald: 'bg-emerald-500 from-emerald-500 to-emerald-600 shadow-emerald-100',
  };

  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-sm font-bold text-gray-700">{label}</span>
        <div className="flex items-baseline gap-2">
           <span className="text-lg font-black text-gray-900">{value}</span>
           <span className="text-xs font-bold text-gray-400">({percent}%)</span>
        </div>
      </div>
      <div className="h-6 w-full bg-gray-50 rounded-full overflow-hidden border border-gray-100 p-1">
        <div 
          className={`h-full rounded-full bg-gradient-to-r ${colors[color]} shadow-lg transition-all duration-1000 ease-out`}
          style={{ width }}
        ></div>
      </div>
    </div>
  );
};

export default Dashboard;