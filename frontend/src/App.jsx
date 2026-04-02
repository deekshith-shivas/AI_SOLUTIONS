import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { DataProvider } from './context/DataContext';
import { ThemeProvider } from './context/ThemeContext';
import { AuthProvider } from './context/AuthContext';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import DashboardLayout from './pages/dashboard/DashboardLayout';
import Home from './pages/dashboard/Home';
import Overview from './pages/dashboard/Overview';
import Careers from './pages/dashboard/Careers';
import SkillGaps from './pages/dashboard/SkillGaps';
import Growth from './pages/dashboard/Growth';
import Simulator from './pages/dashboard/Simulator';
import Roadmap from './pages/dashboard/Roadmap';
import Recommendations from './pages/dashboard/Recommendations';
import Mentor from './pages/dashboard/Mentor';
import Insights from './pages/dashboard/Insights';
import MarketTrends from './pages/dashboard/MarketTrends';
import './index.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <DataProvider>
          <Router>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/dashboard" element={<DashboardLayout />}>
                <Route index element={<Home />} />
                <Route path="overview" element={<Overview />} />
                <Route path="careers" element={<Careers />} />
                <Route path="skills" element={<SkillGaps />} />
                <Route path="growth" element={<Growth />} />
                <Route path="simulator" element={<Simulator />} />
                <Route path="roadmap" element={<Roadmap />} />
                <Route path="recommendations" element={<Recommendations />} />
                <Route path="mentor" element={<Mentor />} />
                <Route path="insights" element={<Insights />} />
                <Route path="trends" element={<MarketTrends />} />
              </Route>
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Router>
        </DataProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

