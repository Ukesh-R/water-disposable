import React, { useState } from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { mockAlerts } from '../data/mockData';
import { AlertTriangle, AlertCircle, Info, Search, Filter } from 'lucide-react';

export default function Alerts() {
  const [activeTab, setActiveTab] = useState<'All' | 'Critical' | 'Warning' | 'Resolved'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAlerts = mockAlerts.filter(a => {
    const matchesSearch = a.region.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.message.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (activeTab === 'All') return matchesSearch;
    if (activeTab === 'Resolved') return matchesSearch && a.status === 'Resolved';
    return matchesSearch && a.severity === activeTab && a.status === 'Active';
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Alert Management</h1>
          <p className="text-gray-500 text-sm mt-1">Monitor and respond to critical water events across regions.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="cursor-pointer hover:border-blue-300 transition-colors" onClick={() => setActiveTab('All')}>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">All Alerts</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{mockAlerts.length}</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-red-300 transition-colors" onClick={() => setActiveTab('Critical')}>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Critical</p>
            <p className="text-3xl font-bold text-red-600 mt-2">{mockAlerts.filter(a => a.severity === 'Critical' && a.status === 'Active').length}</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-orange-300 transition-colors" onClick={() => setActiveTab('Warning')}>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Warning</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">{mockAlerts.filter(a => a.severity === 'Warning' && a.status === 'Active').length}</p>
          </CardContent>
        </Card>
        <Card className="cursor-pointer hover:border-emerald-300 transition-colors" onClick={() => setActiveTab('Resolved')}>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Resolved</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">{mockAlerts.filter(a => a.status === 'Resolved').length}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <div className="border-b border-gray-100 p-4">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="flex space-x-2 w-full sm:w-auto overflow-x-auto pb-2 sm:pb-0">
              {['All', 'Critical', 'Warning', 'Resolved'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab as any)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg whitespace-nowrap transition-colors ${
                    activeTab === tab 
                      ? 'bg-blue-50 text-blue-700' 
                      : 'text-gray-500 hover:text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 sm:w-64">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                <input 
                  type="text" 
                  placeholder="Search alerts..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full"
                />
              </div>
              <button className="p-2 border border-gray-300 bg-white rounded-lg text-gray-600 hover:bg-gray-50">
                <Filter size={16} />
              </button>
            </div>
          </div>
        </div>
        
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Alert Details</th>
                  <th className="px-6 py-4">Region</th>
                  <th className="px-6 py-4">Category</th>
                  <th className="px-6 py-4">Severity</th>
                  <th className="px-6 py-4">Detected</th>
                  <th className="px-6 py-4">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredAlerts.map(alert => (
                  <tr key={alert.id} className="bg-white hover:bg-gray-50 cursor-pointer">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 p-1.5 rounded-lg ${
                          alert.severity === 'Critical' ? 'bg-red-100 text-red-600' :
                          alert.severity === 'Warning' ? 'bg-orange-100 text-orange-600' :
                          'bg-blue-100 text-blue-600'
                        }`}>
                          {alert.severity === 'Critical' ? <AlertTriangle size={16} /> :
                           alert.severity === 'Warning' ? <AlertCircle size={16} /> :
                           <Info size={16} />}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{alert.message}</p>
                          <p className="text-xs text-gray-500 mt-1">ID: {alert.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-900">{alert.region}</td>
                    <td className="px-6 py-4">{alert.category}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                        alert.severity === 'Critical' ? 'bg-red-100 text-red-700' :
                        alert.severity === 'Warning' ? 'bg-orange-100 text-orange-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {alert.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {new Date(alert.detectedAt).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${
                        alert.status === 'Active' ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'
                      }`}>
                        {alert.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredAlerts.length === 0 && (
              <div className="p-8 text-center text-gray-500">No alerts found matching your criteria.</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
