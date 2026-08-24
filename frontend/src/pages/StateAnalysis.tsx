import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '../components/ui/Card';
import { mockStates } from '../data/mockData';
import { Search, Filter, ChevronRight } from 'lucide-react';

export default function StateAnalysis() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  
  const filteredStates = mockStates.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">State Analysis</h1>
          <p className="text-gray-500 text-sm mt-1">Detailed water availability and stress indicators across Indian states.</p>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
            <input 
              type="text" 
              placeholder="Search state..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-9 pr-4 py-2 w-full text-sm border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button className="flex items-center gap-2 px-3 py-2 border border-gray-300 bg-white rounded-lg text-sm text-gray-600 hover:bg-gray-50">
            <Filter size={16} />
            <span>Filter</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredStates.map((state) => (
          <Card 
            key={state.id} 
            className="cursor-pointer hover:shadow-md transition-shadow group"
            onClick={() => navigate(`/states/${state.id}`)}
          >
            <CardContent className="p-5">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">{state.name}</h3>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`px-2 py-0.5 text-[10px] font-bold rounded uppercase tracking-wider ${
                      state.stressLevel === 'Low' ? 'bg-emerald-100 text-emerald-700' :
                      state.stressLevel === 'Moderate' ? 'bg-blue-100 text-blue-700' :
                      state.stressLevel === 'High' ? 'bg-orange-100 text-orange-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {state.stressLevel} STRESS
                    </span>
                  </div>
                </div>
                <div className="p-2 bg-gray-50 rounded-full text-gray-400 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
                  <ChevronRight size={18} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Overall Availability</p>
                  <p className="text-xl font-bold text-gray-900">{state.waterAvailabilityPercentage}%</p>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-1">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: `${state.waterAvailabilityPercentage}%` }} />
                  </div>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-gray-500">Reservoir Storage</p>
                  <p className="text-xl font-bold text-gray-900">{state.reservoirStoragePercentage}%</p>
                  <div className="w-full h-1 bg-gray-100 rounded-full mt-1">
                    <div className="h-full bg-cyan-500 rounded-full" style={{ width: `${state.reservoirStoragePercentage}%` }} />
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between text-sm">
                <div className="flex flex-col">
                  <span className="text-gray-500 text-xs">Groundwater</span>
                  <span className="font-semibold text-gray-800">{state.groundwaterLevelPercentage}%</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-gray-500 text-xs">Rainfall Deviation</span>
                  <span className={`font-semibold ${state.rainfallDeviationPercentage >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                    {state.rainfallDeviationPercentage > 0 ? '+' : ''}{state.rainfallDeviationPercentage}%
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
