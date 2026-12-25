import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './pages/Dashboard';
import VisitorsList from './pages/VisitorsList';
import ApprovalRequests from './pages/ApprovalRequests';
import CompaniesList from './pages/CompaniesList';
import PartenairesList from './pages/PartenairesList';
import ProgrammeList from './pages/ProgrammeList';
import MessagesList from './pages/MessagesList';
import IntervenantsList from './pages/IntervenantsList';
import RegistrationAnalytics from './pages/RegistrationAnalytics';
import SubmitQrManager from './pages/SubmitQrManager';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Dashboard />} />
            <Route path="visitors" element={<VisitorsList />} />
            <Route path="approvals" element={<ApprovalRequests />} />
            <Route path="companies" element={<CompaniesList />} />
            <Route path="submit" element={<SubmitQrManager />} />
            <Route path="partenaires" element={<PartenairesList />} />
            <Route path="programme" element={<ProgrammeList />} />
            <Route path="intervenants" element={<IntervenantsList />} />
            <Route path="messages" element={<MessagesList />} />
            <Route path="registration-analytics" element={<RegistrationAnalytics />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
