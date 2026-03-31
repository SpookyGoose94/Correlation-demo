import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import Home from './pages/Home';
import Correlations from './pages/Correlations';
import CorrelationDetail from './pages/CorrelationDetail';
import Rules from './pages/Rules';
import RuleCreate from './pages/RuleCreate';
import ClusterDetail from './pages/ClusterDetail';
import ImpactDetail from './pages/ImpactDetail';
import EmergingPatternDetail from './pages/EmergingPatternDetail';
import ActivityDetail from './pages/ActivityDetail';
import DataSources from './pages/DataSources';

function App() {
  return (
    <ThemeProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/correlations" element={<Correlations />} />
          <Route path="/correlations/:id" element={<CorrelationDetail />} />
          <Route path="/rules" element={<Rules />} />
          <Route path="/rules/create" element={<RuleCreate />} />
          <Route path="/clusters/:id" element={<ClusterDetail />} />
          <Route path="/dimensions/:id" element={<ImpactDetail />} />
          <Route path="/emerging-patterns/:id" element={<EmergingPatternDetail />} />
          <Route path="/activity/:id" element={<ActivityDetail />} />
          <Route path="/data-sources" element={<DataSources />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
