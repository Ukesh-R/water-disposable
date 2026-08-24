import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { mockStates } from '../data/mockData';
import { Waves, TrendingDown, TrendingUp, AlertTriangle } from 'lucide-react';
import { BarChart, Bar, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Groundwater() {
  const sortedStates = [...mockStates].sort((a, b) => a.groundwaterLevelPercentage - b.groundwaterLevelPercentage);
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Groundwater Monitoring</h1>
        <p className="text-gray-500 text-sm mt-1">State-level groundwater stress and depletion analysis.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">National Avg Level</p>
              <p className="text-3xl font-bold text-blue-600 mt-2">72.1%</p>
            </div>
            <div className="p-3 bg-blue-50 text-blue-600 rounded-full">
              <Waves size={24} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Critical States</p>
              <p className="text-3xl font-bold text-red-600 mt-2">
                {mockStates.filter(s => s.groundwaterLevelPercentage < 50).length}
              </p>
            </div>
            <div className="p-3 bg-red-50 text-red-600 rounded-full">
              <AlertTriangle size={24} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Improving</p>
              <p className="text-3xl font-bold text-emerald-600 mt-2">
                {mockStates.filter(s => s.trend === 'up').length}
              </p>
            </div>
            <div className="p-3 bg-emerald-50 text-emerald-600 rounded-full">
              <TrendingUp size={24} />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5 flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-500">Declining</p>
              <p className="text-3xl font-bold text-orange-600 mt-2">
                {mockStates.filter(s => s.trend === 'down').length}
              </p>
            </div>
            <div className="p-3 bg-orange-50 text-orange-600 rounded-full">
              <TrendingDown size={24} />
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="col-span-1 lg:col-span-2">
          <CardHeader>
            <CardTitle>State-wise Groundwater Levels (%)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={sortedStates} margin={{ top: 20, right: 30, left: 0, bottom: 60 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
                  <XAxis 
                    dataKey="id" 
                    tick={{ fontSize: 10 }} 
                    interval={0} 
                    angle={-45} 
                    textAnchor="end" 
                    stroke="#9ca3af"
                    tickFormatter={(val) => mockStates.find(s => s.id === val)?.name || val}
                  />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <Tooltip 
                    cursor={{fill: 'transparent'}}
                    formatter={(value: number) => [`${value}%`, 'Level']}
                    labelFormatter={(label) => mockStates.find(s => s.id === label)?.name || label}
                  />
                  <Bar 
                    dataKey="groundwaterLevelPercentage" 
                    radius={[4, 4, 0, 0]}
                  >
                    {sortedStates.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.groundwaterLevelPercentage < 50 ? '#ef4444' : entry.groundwaterLevelPercentage < 70 ? '#f59e0b' : '#3b82f6'} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
