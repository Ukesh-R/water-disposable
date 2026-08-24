import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { mockStates } from '../data/mockData';
import { CloudRain, Sun, Cloud, AlertCircle } from 'lucide-react';

export default function Rainfall() {
  const sortedStates = [...mockStates].sort((a, b) => b.rainfallDeviationPercentage - a.rainfallDeviationPercentage);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Rainfall & Climate</h1>
        <p className="text-gray-500 text-sm mt-1">Monsoon tracking, rainfall deviation, and climate impact.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Above Normal</p>
              <p className="text-3xl font-bold text-emerald-600 mt-2">
                {mockStates.filter(s => s.rainfallDeviationPercentage > 10).length} States
              </p>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
              <CloudRain size={24} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Normal</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">
                {mockStates.filter(s => s.rainfallDeviationPercentage >= -10 && s.rainfallDeviationPercentage <= 10).length} States
              </p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
              <Cloud size={24} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Deficient</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">
                {mockStates.filter(s => s.rainfallDeviationPercentage < -10 && s.rainfallDeviationPercentage >= -20).length} States
              </p>
            </div>
            <div className="p-3 bg-orange-50 text-orange-600 rounded-full">
              <Sun size={24} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Scanty</p>
              <p className="text-3xl font-bold text-red-600 mt-2">
                {mockStates.filter(s => s.rainfallDeviationPercentage < -20).length} States
              </p>
            </div>
            <div className="p-3 bg-red-50 text-red-600 rounded-full">
              <AlertCircle size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>State-wise Rainfall Deviation</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-100">
                <tr>
                  <th className="px-6 py-4">State</th>
                  <th className="px-6 py-4">Deviation from Normal</th>
                  <th className="px-6 py-4">Category</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {sortedStates.map(state => {
                  const dev = state.rainfallDeviationPercentage;
                  let category = 'Normal';
                  let colorClass = 'bg-blue-100 text-blue-700';
                  
                  if (dev > 20) { category = 'Excess'; colorClass = 'bg-indigo-100 text-indigo-700'; }
                  else if (dev > 10) { category = 'Above Normal'; colorClass = 'bg-emerald-100 text-emerald-700'; }
                  else if (dev < -20) { category = 'Scanty'; colorClass = 'bg-red-100 text-red-700'; }
                  else if (dev < -10) { category = 'Deficient'; colorClass = 'bg-orange-100 text-orange-700'; }

                  return (
                    <tr key={state.id} className="bg-white hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{state.name}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <span className={`w-12 font-bold ${dev >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                            {dev > 0 ? '+' : ''}{dev}%
                          </span>
                          <div className="w-32 h-2 bg-gray-100 rounded-full flex relative overflow-hidden">
                            {/* A simple diverging bar visualization could go here, but keeping it simple for MVP */}
                            <div 
                              className={`h-full absolute top-0 ${dev >= 0 ? 'bg-emerald-500 left-1/2' : 'bg-red-500 right-1/2'}`}
                              style={{ width: `${Math.min(Math.abs(dev), 50)}%` }}
                            />
                            <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-gray-300"></div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-2.5 py-1 text-xs font-bold rounded-full ${colorClass}`}>
                          {category}
                        </span>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
