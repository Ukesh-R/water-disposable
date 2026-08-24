
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';

import Dashboard from './pages/Dashboard';
import StateAnalysis from './pages/StateAnalysis';
import StateDetails from './pages/StateDetails';
import Reservoirs from './pages/Reservoirs';
import Groundwater from './pages/Groundwater';
import Rainfall from './pages/Rainfall';
import Alerts from './pages/Alerts';
import About from './pages/About';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="states" element={<StateAnalysis />} />
          <Route path="states/:stateId" element={<StateDetails />} />
          <Route path="reservoirs" element={<Reservoirs />} />
          <Route path="groundwater" element={<Groundwater />} />
          <Route path="rainfall" element={<Rainfall />} />
          <Route path="alerts" element={<Alerts />} />
          <Route path="about" element={<About />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
