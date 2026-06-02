import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Login } from './pages/Login';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { DashboardHome } from './pages/Dashboard';
import { GenericPage } from './pages/GenericPage';
import { ProductRegistration } from './pages/ProductRegistration';
import { WarrantyManagement } from './pages/WarrantyManagement';
import { ComplaintManagement } from './pages/ComplaintManagement';
import { CustomerPortalLayout } from './components/layout/CustomerPortalLayout';
import { CustomerDashboard } from './pages/CustomerDashboard';

import { QualityInspection } from './pages/QualityInspection';
import { AnomalyAssignment } from './pages/AnomalyAssignment';
import { AnomalyProcessing } from './pages/AnomalyProcessing';
import { SupervisorConfirmation } from './pages/SupervisorConfirmation';
import { ChecklistSettingPage } from './pages/ChecklistSetting';
import { QualityReports } from './pages/QualityReports';
import { IntranetConfigPage } from './pages/IntranetConfig';
import { ErrorCodeManagement } from './pages/ErrorCodeManagement';
import { AnomalyHandlingMethod } from './pages/AnomalyHandlingMethod';
import { ComplaintDetermination } from './pages/ComplaintDetermination';
import { QualityTraceability } from './pages/QualityTraceability';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Quality Management System (Direct Access/Mobile Friendly Routes) */}
        <Route path="/quality/inspection" element={<QualityInspection />} />
        <Route path="/quality/processing" element={<AnomalyProcessing />} />
        
        {/* Admin Backend */}
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="warranty">
            <Route path="registration" element={<ProductRegistration />} />
            <Route path="management" element={<WarrantyManagement />} />
            <Route path="complaint-internal" element={<ComplaintManagement />} />
            <Route path="*" element={<GenericPage />} />
          </Route>
          
          <Route path="quality">
            <Route path="complaint-determination" element={<ComplaintDetermination />} />
            <Route path="assignment" element={<AnomalyAssignment />} />
            <Route path="confirmation" element={<SupervisorConfirmation />} />
            <Route path="settings" element={<ChecklistSettingPage />} />
            <Route path="codes" element={<ErrorCodeManagement />} />
            <Route path="handling-methods" element={<AnomalyHandlingMethod />} />
            <Route path="traceability" element={<QualityTraceability />} />
            <Route path="intranet" element={<IntranetConfigPage />} />
            <Route path="*" element={<GenericPage />} />
          </Route>

          <Route path="reports" element={<QualityReports />} />
          <Route path="surveys/*" element={<GenericPage />} />
          <Route path="system/*" element={<GenericPage />} />
        </Route>

        {/* Customer Portal */}
        <Route path="/customer" element={<CustomerPortalLayout />}>
          <Route index element={<Navigate to="announcements" replace />} />
          <Route path="announcements" element={<CustomerDashboard />} />
          <Route path="warranty" element={<WarrantyManagement />} />
          <Route path="*" element={<div className="p-8 text-center text-gray-500">此功能開發中，敬請期待。</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
