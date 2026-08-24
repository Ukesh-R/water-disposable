
import { Card, CardContent } from '../components/ui/Card';
import { Info, Database, ShieldAlert, Code } from 'lucide-react';

export default function About() {
  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">About JalDrishti</h1>
        <p className="text-gray-500 text-lg mt-2">India Water Intelligence Platform (MVP)</p>
      </div>

      <Card>
        <CardContent className="p-8 space-y-6">
          <div className="flex items-start gap-4">
            <div className="mt-1 p-3 bg-blue-50 text-blue-600 rounded-xl">
              <Info size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">What is JalDrishti?</h2>
              <p className="text-gray-600 mt-2 leading-relaxed">
                JalDrishti is a comprehensive dashboard designed to provide actionable insights into India's water resources. 
                It helps policy makers, researchers, and citizens understand water availability, reservoir levels, groundwater depletion, 
                and rainfall trends across the country. By visualizing complex datasets, JalDrishti aims to highlight critical water 
                stress regions and promote sustainable water management.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 flex items-start gap-4">
            <div className="mt-1 p-3 bg-amber-50 text-amber-600 rounded-xl">
              <ShieldAlert size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Important Disclaimer: Demo Data</h2>
              <p className="text-gray-600 mt-2 leading-relaxed">
                <strong>This application is currently an MVP and uses synthetic, mock data for demonstration purposes only.</strong> 
                The statistics, alerts, and water availability percentages shown on this dashboard do not reflect real-time 
                conditions and are not being retrieved from any live backend or external API.
              </p>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 flex items-start gap-4">
            <div className="mt-1 p-3 bg-emerald-50 text-emerald-600 rounded-xl">
              <Database size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Intended Data Sources</h2>
              <p className="text-gray-600 mt-2 leading-relaxed">
                When fully operational, this platform intends to aggregate and analyze data from authoritative sources including:
              </p>
              <ul className="list-disc list-inside mt-3 text-gray-600 space-y-1">
                <li>Central Water Commission (CWC)</li>
                <li>India Water Resources Information System (India-WRIS)</li>
                <li>Central Ground Water Board (CGWB)</li>
                <li>India Meteorological Department (IMD)</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-100 pt-6 flex items-start gap-4">
            <div className="mt-1 p-3 bg-purple-50 text-purple-600 rounded-xl">
              <Code size={28} />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-900">Technology Stack</h2>
              <p className="text-gray-600 mt-2 leading-relaxed">
                Built with modern web technologies: React, TypeScript, Tailwind CSS, and Recharts. Designed with a focus on responsive, 
                accessible, and professional enterprise-grade data visualization.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
