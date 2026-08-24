import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { mockStates, mockDistricts } from '../data/mockData';
import { ChevronLeft, MapPin } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Simple mock trend data for a state
const mockStateTrend = [
  { month: 'Jan', availability: 65, reservoir: 60, groundwater: 70 },
  { month: 'Feb', availability: 62, reservoir: 55, groundwater: 68 },
  { month: 'Mar', availability: 58, reservoir: 45, groundwater: 65 },
  { month: 'Apr', availability: 55, reservoir: 35, groundwater: 60 },
  { month: 'May', availability: 50, reservoir: 25, groundwater: 55 },
  { month: 'Jun', availability: 48, reservoir: 20, groundwater: 52 },
];

export default function StateDetails() {
  const { stateId } = useParams<{ stateId: string }>();
  const state = mockStates.find(s => s.id === stateId);
  const districts = mockDistricts.filter(d => d.stateId === stateId);

  if (!state) {
    return (
      <div className="flex flex-col items-center justify-center h-96">
        <h2 className="text-2xl font-bold text-gray-800">State not found</h2>
        <Link to="/states" className="text-blue-600 mt-4 hover:underline">Return to State Analysis</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 mb-2">
        <Link to="/states" className="p-2 rounded-full hover:bg-gray-200 transition-colors bg-white border border-gray-200 text-gray-500">
          <ChevronLeft size={20} />
        </Link>
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-gray-900">{state.name} Water Overview</h1>
            <span className={`px-2.5 py-0.5 text-xs font-bold rounded-full uppercase tracking-wider ${
              state.stressLevel === 'Low' ? 'bg-emerald-100 text-emerald-700' :
              state.stressLevel === 'Moderate' ? 'bg-blue-100 text-blue-700' :
              state.stressLevel === 'High' ? 'bg-orange-100 text-orange-700' :
              'bg-red-100 text-red-700'
            }`}>
              {state.stressLevel} STRESS
            </span>
          </div>
          <p className="text-gray-500 text-sm mt-1">Detailed analysis of water resources, reservoirs, and district-level metrics.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Availability</p>
            <p className="text-2xl font-bold text-blue-600 mt-1">{state.waterAvailabilityPercentage}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Reservoir Storage</p>
            <p className="text-2xl font-bold text-cyan-600 mt-1">{state.reservoirStoragePercentage}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Groundwater</p>
            <p className="text-2xl font-bold text-teal-600 mt-1">{state.groundwaterLevelPercentage}%</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-sm font-medium text-gray-500">Rainfall Deviation</p>
            <p className={`text-2xl font-bold mt-1 ${state.rainfallDeviationPercentage >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
              {state.rainfallDeviationPercentage > 0 ? '+' : ''}{state.rainfallDeviationPercentage}%
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Availability Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockStateTrend}>
                  <defs>
                    <linearGradient id="colorAvail" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip />
                  <Area type="monotone" dataKey="availability" stroke="#2563eb" strokeWidth={2} fillOpacity={1} fill="url(#colorAvail)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>District-wise Water Status</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {districts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left text-gray-500">
                  <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
                    <tr>
                      <th className="px-4 py-3">District</th>
                      <th className="px-4 py-3">Availability</th>
                      <th className="px-4 py-3">Groundwater</th>
                      <th className="px-4 py-3">Stress</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {districts.map(d => (
                      <tr key={d.id} className="bg-white hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-gray-900 flex items-center gap-2">
                          <MapPin size={14} className="text-gray-400" />
                          {d.name}
                        </td>
                        <td className="px-4 py-3">{d.availabilityPercentage}%</td>
                        <td className="px-4 py-3">{d.groundwaterPercentage}%</td>
                        <td className="px-4 py-3">
                          <span className={`px-2 py-1 text-[10px] font-bold rounded uppercase ${
                            d.stressLevel === 'Critical' ? 'bg-red-100 text-red-700' :
                            d.stressLevel === 'High' ? 'bg-orange-100 text-orange-700' :
                            d.stressLevel === 'Moderate' ? 'bg-blue-100 text-blue-700' :
                            'bg-emerald-100 text-emerald-700'
                          }`}>
                            {d.stressLevel}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="p-6 text-center text-gray-500">No district data available for this state.</div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
