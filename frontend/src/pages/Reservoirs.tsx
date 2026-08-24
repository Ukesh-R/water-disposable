import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { mockReservoirs } from '../data/mockData';
import { Search, Filter, ArrowUp, ArrowDown, Minus } from 'lucide-react';

export default function Reservoirs() {
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredReservoirs = mockReservoirs.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    r.stateName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalCapacity = mockReservoirs.reduce((acc, r) => acc + r.capacityBcm, 0);
  const currentStorage = mockReservoirs.reduce((acc, r) => acc + r.currentStorageBcm, 0);
  const averagePercentage = (currentStorage / totalCapacity) * 100;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reservoir Storage Monitoring</h1>
          <p className="text-gray-500 text-sm mt-1">Live capacity and storage levels of major Indian reservoirs.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Total Monitored</p>
            <p className="text-3xl font-bold text-gray-900 mt-2">{mockReservoirs.length}</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Avg Storage Level</p>
            <p className="text-3xl font-bold text-blue-600 mt-2">{averagePercentage.toFixed(1)}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Critical Status</p>
            <p className="text-3xl font-bold text-red-600 mt-2">
              {mockReservoirs.filter(r => r.status === 'Critical' || r.percentageFull < 40).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Above Normal</p>
            <p className="text-3xl font-bold text-emerald-600 mt-2">
              {mockReservoirs.filter(r => r.status === 'Above Normal').length}
            </p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader className="border-b border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-4">
          <CardTitle>Major Reservoirs Status</CardTitle>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
              <input 
                type="text" 
                placeholder="Search reservoir..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-9 pr-4 py-2 text-sm border border-gray-300 rounded-lg bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64"
              />
            </div>
            <button className="p-2 border border-gray-300 bg-white rounded-lg text-gray-600 hover:bg-gray-50">
              <Filter size={16} />
            </button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">Reservoir</th>
                  <th className="px-6 py-4">State</th>
                  <th className="px-6 py-4 text-right">Capacity (BCM)</th>
                  <th className="px-6 py-4 text-right">Current (BCM)</th>
                  <th className="px-6 py-4">Storage %</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filteredReservoirs.map(r => (
                  <tr key={r.id} className="bg-white hover:bg-gray-50">
                    <td className="px-6 py-4 font-bold text-gray-900">{r.name}</td>
                    <td className="px-6 py-4">{r.stateName}</td>
                    <td className="px-6 py-4 text-right font-medium">{r.capacityBcm.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-medium">{r.currentStorageBcm.toFixed(2)}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-gray-900 w-12">{r.percentageFull}%</span>
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${
                              r.percentageFull < 40 ? 'bg-red-500' :
                              r.percentageFull < 60 ? 'bg-orange-500' :
                              r.percentageFull < 80 ? 'bg-blue-500' : 'bg-emerald-500'
                            }`}
                            style={{ width: `${r.percentageFull}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${
                        r.status === 'Critical' ? 'bg-red-100 text-red-700' :
                        r.status === 'Below Normal' ? 'bg-orange-100 text-orange-700' :
                        r.status === 'Above Normal' ? 'bg-emerald-100 text-emerald-700' :
                        'bg-blue-100 text-blue-700'
                      }`}>
                        {r.status}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center text-gray-500">
                        {r.trend === 'up' && <ArrowUp size={16} className="text-emerald-500" />}
                        {r.trend === 'down' && <ArrowDown size={16} className="text-red-500" />}
                        {r.trend === 'stable' && <Minus size={16} className="text-gray-400" />}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredReservoirs.length === 0 && (
              <div className="p-8 text-center text-gray-500">No reservoirs found matching "{searchTerm}"</div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
