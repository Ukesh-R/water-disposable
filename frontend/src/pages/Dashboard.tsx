import { Droplets, Waves, CloudRain, AlertTriangle, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { mockStates, mockAlerts, mockNationalTrends } from '../data/mockData';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export default function Dashboard() {
  const criticalAlerts = mockAlerts.filter(a => a.severity === 'Critical' && a.status === 'Active');
  
  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <div>
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight">India Water Availability</h1>
        <p className="text-gray-500 mt-1">Monitor water availability, reservoirs, groundwater, rainfall and regional water stress across India.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard 
          title="Total Water Storage"
          value="68.4%"
          trend="+4.2%"
          trendUp={true}
          icon={Droplets}
          color="blue"
        />
        <KPICard 
          title="Groundwater Avg"
          value="72.1%"
          trend="-1.5%"
          trendUp={false}
          icon={Waves}
          color="cyan"
        />
        <KPICard 
          title="Rainfall Deviation"
          value="-4.5%"
          trend="+2.1%"
          trendUp={true}
          icon={CloudRain}
          color="teal"
        />
        <KPICard 
          title="Critical Regions"
          value="12"
          trend="+3"
          trendUp={false} // more critical is bad
          icon={AlertTriangle}
          color="red"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* National Trend */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>National Water Availability Trend</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockNationalTrends} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorWater" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorRes" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend />
                  <Area type="monotone" name="Water Avail." dataKey="waterAvailability" stroke="#0ea5e9" fillOpacity={1} fill="url(#colorWater)" />
                  <Area type="monotone" name="Reservoir" dataKey="reservoirStorage" stroke="#0284c7" fillOpacity={1} fill="url(#colorRes)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Critical Alerts */}
        <Card className="flex flex-col">
          <CardHeader className="pb-3 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <CardTitle>Critical Water Alerts</CardTitle>
              <span className="bg-red-100 text-red-700 text-xs font-bold px-2.5 py-0.5 rounded-full">{criticalAlerts.length} Active</span>
            </div>
          </CardHeader>
          <CardContent className="p-0 flex-1 overflow-y-auto">
            <div className="divide-y divide-gray-100">
              {criticalAlerts.map(alert => (
                <div key={alert.id} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className="mt-0.5 p-1.5 bg-red-100 text-red-600 rounded-lg">
                      <AlertTriangle size={16} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900">{alert.region}</h4>
                      <p className="text-xs font-medium text-red-600 mt-0.5">{alert.category} Stress</p>
                      <p className="text-xs text-gray-600 mt-1.5 leading-relaxed">{alert.message}</p>
                      <p className="text-[10px] text-gray-400 mt-2">Detected: {new Date(alert.detectedAt).toLocaleDateString()}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* State-wise comparison table */}
      <Card>
        <CardHeader>
          <CardTitle>State-wise Water Availability</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500">
              <thead className="text-xs text-gray-700 uppercase bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3">State</th>
                  <th className="px-4 py-3">Availability</th>
                  <th className="px-4 py-3">Reservoir</th>
                  <th className="px-4 py-3">Groundwater</th>
                  <th className="px-4 py-3">Stress Level</th>
                </tr>
              </thead>
              <tbody>
                {mockStates.slice(0, 8).map(state => (
                  <tr key={state.id} className="bg-white border-b border-gray-100 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">{state.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <span className="font-semibold">{state.waterAvailabilityPercentage}%</span>
                        <div className="w-16 h-1.5 bg-gray-200 rounded-full overflow-hidden">
                          <div 
                            className={`h-full rounded-full ${state.waterAvailabilityPercentage > 75 ? 'bg-emerald-500' : state.waterAvailabilityPercentage > 50 ? 'bg-blue-500' : 'bg-orange-500'}`} 
                            style={{ width: `${state.waterAvailabilityPercentage}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">{state.reservoirStoragePercentage}%</td>
                    <td className="px-4 py-3">{state.groundwaterLevelPercentage}%</td>
                    <td className="px-4 py-3">
                      <span className={`px-2.5 py-1 text-xs font-medium rounded-full ${
                        state.stressLevel === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                        state.stressLevel === 'Moderate' ? 'bg-blue-100 text-blue-700' :
                        state.stressLevel === 'High' ? 'bg-orange-100 text-orange-700' :
                        'bg-red-100 text-red-700'
                      }`}>
                        {state.stressLevel}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function KPICard({ title, value, trend, trendUp, icon: Icon, color }: { title: string, value: string, trend: string, trendUp: boolean, icon: any, color: 'blue'|'cyan'|'teal'|'red' }) {
  const colorMap = {
    blue: 'text-blue-600 bg-blue-100',
    cyan: 'text-cyan-600 bg-cyan-100',
    teal: 'text-teal-600 bg-teal-100',
    red: 'text-red-600 bg-red-100',
  };

  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-gray-500 tracking-tight">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
          </div>
          <div className={`p-3 rounded-2xl ${colorMap[color]}`}>
            <Icon size={24} strokeWidth={2} />
          </div>
        </div>
        <div className="mt-4 flex items-center text-sm">
          <span className={`flex items-center font-semibold ${trendUp ? 'text-emerald-600' : 'text-red-600'}`}>
            {trendUp ? <ArrowUpRight size={16} className="mr-1" /> : <ArrowDownRight size={16} className="mr-1" />}
            {trend}
          </span>
          <span className="text-gray-400 ml-2">vs last month</span>
        </div>
      </CardContent>
    </Card>
  );
}
