import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { TurnoSmartLanding } from "@/components/turnosmart/TurnoSmartLanding";
import { useAuth } from "@/hooks/useAuth";
import ProtectedRoute from "@/components/ProtectedRoute";

import Colaboradores from "@/pages/Colaboradores";
import ColaboradorDetailLayout from "@/components/colaboradores/ColaboradorDetailLayout";
import LegacyTabRedirect from "@/components/colaboradores/LegacyTabRedirect";
import ProfileTab from "@/components/colaboradores/tabs/ProfileTab";
import ContractTab from "@/components/colaboradores/tabs/ContractTab";
import PlanningTab from "@/components/colaboradores/tabs/PlanningTab";
import AbsencesTab from "@/components/colaboradores/tabs/AbsencesTab";
import PermissionsTab from "@/components/colaboradores/tabs/PermissionsTab";
import SystemTab from "@/components/colaboradores/tabs/SystemTab";
import HR from "@/pages/HR";
import MiActividad from "@/pages/MiActividad";
import { ConfigurationHub } from "@/components/ConfigurationHub";

// Dashboard Components
import Index from "@/pages/Index";
import Dashboard from "@/pages/Dashboard";
import Auth from "@/pages/Auth";
import Login from "@/pages/Login";
import PasswordReset from "@/pages/PasswordReset";
import TestPasswordFlow from "@/pages/TestPasswordFlow";
import DatabaseCleanup from "@/pages/DatabaseCleanup";
import NotFound from "@/pages/NotFound";
import TurnoPublicView from "@/pages/TurnoPublicView";
import AdminRoute from "@/components/AdminRoute";
import AdminDashboard from "@/pages/AdminDashboard";
import AdminUserManagement from "@/pages/AdminUserManagement";
import AdminStats from "@/pages/AdminStats";
import AdminSettings from "@/pages/AdminSettings";
import Onboarding from "@/pages/Onboarding";
import OnboardingCreateOrganization from "@/pages/OnboardingCreateOrganization";
import Terms from "@/pages/Terms";
import Privacy from "@/pages/Privacy";
import AuthCallback from "@/pages/AuthCallback";
import InviteAccept from "@/pages/InviteAccept";
import RegisterInvite from "@/pages/RegisterInvite";
import LinkAccount from "@/pages/LinkAccount";
import EstablishmentDetail from "@/pages/EstablishmentDetail";
import DashboardEmpleado from "@/pages/DashboardEmpleado";
import DashboardManager from "@/pages/DashboardManager";
import DashboardDirector from "@/pages/DashboardDirector";
import DashboardAdministrator from "@/pages/DashboardAdministrator";
import DashboardOwner from "@/pages/DashboardOwner";
import RoleBasedRedirect from "@/components/RoleBasedRedirect";
import RoleBasedDashboard from "@/components/RoleBasedDashboard";

import DebugEmails from "@/pages/DebugEmails";

// Feature pages
import Turnos from "@/pages/Turnos";
import TurnosCrear from "@/pages/TurnosCrear";
import TurnosGuardados from "@/pages/TurnosGuardados";


import PlanificacionAutomatica from "@/pages/PlanificacionAutomatica";
import TurnosRotativos from "@/pages/TurnosRotativos";
import TurnosNocturnos from "@/pages/TurnosNocturnos";
import CalendarDay from "@/pages/CalendarDay";
import DevLogin from "@/pages/DevLogin";
import BancoHoras from "@/pages/BancoHoras";
import GestionJornadaLaboralCrear from "@/pages/GestionJornadaLaboralCrear";
import SolicitudesCambio from "@/pages/SolicitudesCambio";
import SolicitudesAusencia from "@/pages/SolicitudesAusencia";
import BalanceAnual from "@/pages/BalanceAnual";
import PoliticasLaborales from "@/pages/PoliticasLaborales";
import Ausencias from "@/pages/Ausencias";

// HR Pages
import HRResumen from "@/pages/hr/HRResumen";
import HROnboarding from "@/pages/hr/HROnboarding";
import HRExits from "@/pages/hr/HRExits";
import HRFinPeriodoPrueba from "@/pages/hr/HRFinPeriodoPrueba";
import HRIncompleteProfiles from "@/pages/hr/HRIncompleteProfiles";
import HRVacationCounter from "@/pages/hr/HRVacationCounter";
import HRAbsenceLog from "@/pages/hr/HRAbsenceLog";
import HRWorkPermits from "@/pages/hr/HRWorkPermits";
import HRContractModifications from "@/pages/hr/HRContractModifications";
import HRClockInTracking from "@/pages/hr/HRClockInTracking";
import HRDocumentSigning from "@/pages/hr/HRDocumentSigning";
import HRPayrollDistribution from "@/pages/hr/HRPayrollDistribution";
import HROverview from "@/pages/hr/HROverview";
import HRTeam from "@/pages/hr/HRTeam";
import HRHoursWorked from "@/pages/hr/HRHoursWorked";
import HRAbsences from "@/pages/hr/HRAbsences";
import Exportar from "@/pages/Exportar";
import Ayuda from "@/pages/Ayuda";
import FAQ from "@/pages/FAQ";
import { MainLayout } from "@/components/MainLayout";
import PerfilAdmin from "@/pages/PerfilAdmin";
import OldTurnosmart from "@/pages/OldTurnosmart";
import Activity from "@/pages/Activity";
import TiempoTrabajo from "@/pages/TiempoTrabajo";
import MisPreferencias from "@/pages/MisPreferencias";
import { SettingsLayout } from "@/components/SettingsLayout";
import { SettingsSchedulesLayout } from "@/components/SettingsSchedulesLayout";
import ContactSettings from "@/pages/ContactSettings";
import CollectiveAgreementSettings from "@/pages/CollectiveAgreementSettings";
import ProductivitySettings from "@/pages/ProductivitySettings";
import EstablishmentsSettings from "@/pages/EstablishmentsSettings";
import PrintSettings from "@/pages/PrintSettings";
import PreferencesSettings from "@/pages/PreferencesSettings";
import NotificationsSettings from "@/pages/NotificationsSettings";
import WageAnalysisSettings from "@/pages/WageAnalysisSettings";
import PaymentPreferencesSettings from "@/pages/PaymentPreferencesSettings";
import TimeoffRulesSettings from "@/pages/TimeoffRulesSettings";
import TemplatesDocusSettings from "@/pages/TemplatesDocusSettings";
import JobsSettings from "@/pages/JobsSettings";
import ClockinClockoutSettings from "@/pages/ClockinClockoutSettings";
import MarketplaceSettings from "@/pages/MarketplaceSettings";
import RGPDSettings from "@/pages/RGPDSettings";
import AddEstablishment from "@/pages/AddEstablishment";
import ConfigurationLegacy from "@/pages/ConfigurationLegacy";
import { GestionJornadaLaboral } from "@/components/GestionJornadaLaboral";
import { AddColaboradorSheetRoute } from "@/components/colaboradores/AddColaboradorSheetRoute";
import { AddAbsenceRequestRoute } from "@/components/routing/AddAbsenceRequestRoute";
import { AbsenceDetailRoute } from "@/components/routing/AbsenceDetailRoute";

// Component for handling landing vs dashboard routing
const LandingOrDashboard = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Cargando TurnoSmart...</p>
        </div>
      </div>
    );
  }

  // If user is authenticated, redirect to day view calendar
  if (user) {
    return <Navigate to="/turnos/day" replace />;
  }

  // Si no está autenticado, mostrar el landing directamente
  return <TurnoSmartLanding />;
};

// Protected Dashboard wrapper with role-based routing
const DashboardWrapper = () => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto"></div>
          <p className="text-sm text-muted-foreground">Cargando panel de control...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return <Index />;
};

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Landing Page - Pública */}
        <Route path="/home" element={<TurnoSmartLanding />} />
        
        {/* Ruta raíz - Decide entre landing o dashboard */}
        <Route path="/" element={<LandingOrDashboard />} />
        
        {/* Authentication - Consolidated in /auth */}
        <Route path="/auth" element={<Auth />} />
        <Route path="/dev-login" element={<DevLogin />} />
        <Route path="/login" element={<Navigate to="/auth" replace />} />
        <Route path="/password-reset" element={<PasswordReset />} />
        <Route path="/auth/callback" element={<AuthCallback />} />
        
        {/* Invitation acceptance */}
        <Route path="/invite/accept" element={<InviteAccept />} />
        <Route path="/register-invite" element={<RegisterInvite />} />
        <Route path="/link-account" element={<LinkAccount />} />
        
        {/* Onboarding routes */}
        <Route path="/onboarding/create-organization" element={<ProtectedRoute><OnboardingCreateOrganization /></ProtectedRoute>} />
        <Route path="/onboarding" element={<ProtectedRoute><OnboardingCreateOrganization /></ProtectedRoute>} />
        
        {/* Legacy redirects to /auth */}
        <Route path="/register" element={<Navigate to="/auth" replace />} />
        <Route path="/users/sign_in" element={<Navigate to="/auth" replace />} />
        
        {/* Legal pages */}
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        
        {/* Test page for development */}
        <Route path="/test-password-flow" element={<TestPasswordFlow />} />
        <Route path="/database-cleanup" element={<DatabaseCleanup />} />
        
        {/* Debug - only for development */}
        <Route path="/debug-emails" element={<DebugEmails />} />
        
        {/* FASE 3: Dashboard canónico único */}
        <Route path="/dashboard" element={<ProtectedRoute><RoleBasedDashboard /></ProtectedRoute>} />
        
        {/* Legacy route redirect */}
        <Route path="/role-redirect" element={<Navigate to="/dashboard" replace />} />
        
        {/* Legacy dashboards - HTTP 301 redirects (compatibilidad) */}
        <Route path="/dashboard-empleado" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard-manager" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard-director" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard-administrator" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard-owner" element={<Navigate to="/dashboard" replace />} />
        
        {/* Preview routes - mantener para testing */}
        <Route path="/dashboard-empleado-preview" element={<DashboardEmpleado />} />
        <Route path="/dashboard-manager-preview" element={<DashboardManager />} />
        <Route path="/dashboard-director-preview" element={<DashboardDirector />} />
        <Route path="/dashboard-administrator-preview" element={<DashboardAdministrator />} />
        <Route path="/dashboard-owner-preview" element={<DashboardOwner />} />
        <Route path="/mi-actividad" element={<ProtectedRoute><MiActividad /></ProtectedRoute>} />
        
        {/* Employee Management - Protected route */}
            <Route path="/colaboradores">
              <Route index element={<ProtectedRoute><Colaboradores /></ProtectedRoute>} />
              {/* FASE 6 - Ruta que reutiliza AddColaboradorSheet (mismo componente para añadir/editar) */}
              <Route 
                path="new" 
                element={
                  <ProtectedRoute>
                    <AddColaboradorSheetRoute />
                  </ProtectedRoute>
                } 
              />
            </Route>

            {/* Ausencias routes - FASE 6 */}
            <Route path="/ausencias">
              <Route 
                path="request/new" 
                element={
                  <ProtectedRoute>
                    <AddAbsenceRequestRoute />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path=":requestId" 
                element={
                  <ProtectedRoute>
                    <AbsenceDetailRoute />
                  </ProtectedRoute>
                } 
              />
            </Route>
            
            {/* FASE 6 - Legacy redirect from /equipo to /colaboradores */}
            <Route path="/equipo" element={<Navigate to="/colaboradores" replace />} />
            <Route path="/equipo/new" element={<Navigate to="/colaboradores/new" replace />} />
            <Route path="/equipo/:id/*" element={<Navigate to="/colaboradores/:id" replace />} />
            
            {/* Colaborador tabs with nested routes */}
            <Route 
              path="/colaboradores/:id" 
              element={
                <ProtectedRoute>
                  <ColaboradorDetailLayout />
                </ProtectedRoute>
              }
            >
              <Route index element={<LegacyTabRedirect />} />
              <Route path="profile" element={<ProfileTab />} />
              <Route path="contract" element={<ContractTab />} />
              <Route path="planning" element={<PlanningTab />} />
              <Route path="absences" element={<AbsencesTab />} />
              <Route path="permissions" element={<PermissionsTab />} />
              <Route path="system" element={<SystemTab />} />
            </Route>
            
            <Route path="/colaboradores/:empleadoId/tiempo-trabajo" element={<ProtectedRoute><TiempoTrabajo /></ProtectedRoute>} />
        
        {/* HR - Protected routes */}
        <Route path="/hr" element={<ProtectedRoute><HR /></ProtectedRoute>} />
        <Route path="/hr/home" element={<ProtectedRoute><HRResumen /></ProtectedRoute>} />
        <Route path="/hr/onboarding" element={<ProtectedRoute><HROnboarding /></ProtectedRoute>} />
        <Route path="/hr/exits" element={<ProtectedRoute><HRExits /></ProtectedRoute>} />
        <Route path="/hr/fin-periodo-prueba" element={<ProtectedRoute><HRFinPeriodoPrueba /></ProtectedRoute>} />
        <Route path="/hr/incomplete-profiles" element={<ProtectedRoute><HRIncompleteProfiles /></ProtectedRoute>} />
        <Route path="/hr/vacation-counter" element={<ProtectedRoute><HRVacationCounter /></ProtectedRoute>} />
        <Route path="/hr/absence-log" element={<ProtectedRoute><HRAbsenceLog /></ProtectedRoute>} />
        <Route path="/hr/work-permits" element={<ProtectedRoute><HRWorkPermits /></ProtectedRoute>} />
        <Route path="/hr/contract-modifications" element={<ProtectedRoute><HRContractModifications /></ProtectedRoute>} />
        <Route path="/hr/clock-in-tracking" element={<ProtectedRoute><HRClockInTracking /></ProtectedRoute>} />
        <Route path="/hr/document-signing" element={<ProtectedRoute><HRDocumentSigning /></ProtectedRoute>} />
        <Route path="/hr/payroll-distribution" element={<ProtectedRoute><HRPayrollDistribution /></ProtectedRoute>} />
        <Route path="/hr/overview" element={<ProtectedRoute><HROverview /></ProtectedRoute>} />
        <Route path="/hr/team" element={<ProtectedRoute><HRTeam /></ProtectedRoute>} />
        <Route path="/hr/hours-worked" element={<ProtectedRoute><HRHoursWorked /></ProtectedRoute>} />
        <Route path="/hr/absences" element={<ProtectedRoute><HRAbsences /></ProtectedRoute>} />
        
        {/* Feature pages - Protected routes */}
        <Route path="/cuadrante" element={<ProtectedRoute><Turnos /></ProtectedRoute>} />
        
        {/* TurnoSmart - Nested routes for different calendar views */}
        <Route path="/turnosmart">
          {/* Redirect /turnosmart to /turnosmart/week by default */}
          <Route index element={<Navigate to="/turnosmart/week" replace />} />
          
          {/* Week view (employee view) - current GoogleCalendarStyle */}
          <Route path="week" element={
            <ProtectedRoute>
              <MainLayout><TurnosCrear /></MainLayout>
            </ProtectedRoute>
          } />
          
          {/* Day view */}
          <Route path="day" element={
            <ProtectedRoute>
              <MainLayout><CalendarDay /></MainLayout>
            </ProtectedRoute>
          } />
          
          {/* Future views - redirect to week for now */}
          <Route path="tags" element={<Navigate to="/turnosmart/week" replace />} />
          <Route path="month" element={<Navigate to="/turnosmart/week" replace />} />
          <Route path="attendance" element={<Navigate to="/turnosmart/week" replace />} />
        </Route>
        
        
        {/* Turnos routes - New structure */}
        <Route path="/turnos">
          {/* Redirect /turnos to /turnos/day by default */}
          <Route index element={<Navigate to="/turnos/day" replace />} />
          
          {/* Day view - Primary calendar view */}
          <Route path="day" element={
            <ProtectedRoute>
              <MainLayout><CalendarDay /></MainLayout>
            </ProtectedRoute>
          } />
          
          {/* Week view (employee view) */}
          <Route path="week" element={
            <ProtectedRoute>
              <MainLayout><TurnosCrear /></MainLayout>
            </ProtectedRoute>
          } />
        </Route>
        
        <Route path="/turnos/guardados" element={<ProtectedRoute><TurnosGuardados /></ProtectedRoute>} />
        <Route path="/turnos/crear" element={<ProtectedRoute><TurnosCrear /></ProtectedRoute>} />
          
        <Route path="/planificacion-automatica" element={<ProtectedRoute><PlanificacionAutomatica /></ProtectedRoute>} />
        <Route path="/banco-horas" element={<ProtectedRoute><BancoHoras /></ProtectedRoute>} />
        <Route path="/solicitudes-cambio" element={<ProtectedRoute><SolicitudesCambio /></ProtectedRoute>} />
        <Route path="/solicitudes-ausencia" element={<ProtectedRoute><SolicitudesAusencia /></ProtectedRoute>} />
        <Route path="/balance-anual" element={<ProtectedRoute><BalanceAnual /></ProtectedRoute>} />
        
        {/* Settings Routes */}
        <Route 
          path="/settings" 
          element={
            <ProtectedRoute>
              <SettingsLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={null} />
          <Route path="contact" element={<ContactSettings />} />
          <Route path="collective-agreement" element={<CollectiveAgreementSettings />} />
          <Route path="productivity" element={<ProductivitySettings />} />
          <Route path="locations" element={<EstablishmentsSettings />} />
          <Route path="locations/new" element={<AddEstablishment />} />
          <Route path="locations/:establishmentName" element={<EstablishmentDetail />} />
          <Route path="print" element={<PrintSettings />} />
          <Route path="preferences" element={<PreferencesSettings />} />
          <Route path="notifications" element={<NotificationsSettings />} />
          <Route path="wage-analysis" element={<WageAnalysisSettings />} />
          <Route path="payment-preferences" element={<PaymentPreferencesSettings />} />
          <Route path="timeoff-rules" element={<TimeoffRulesSettings />} />
          <Route path="templates-docus" element={<TemplatesDocusSettings />} />
          <Route path="jobs" element={<JobsSettings />} />
          <Route path="clockin-clockout" element={<ClockinClockoutSettings />} />
          <Route path="marketplace" element={<MarketplaceSettings />} />
          <Route path="RGPD" element={<RGPDSettings />} />
        </Route>

        {/* FASE 4: Settings Schedules Routes */}
        <Route 
          path="/settings/schedules" 
          element={
            <ProtectedRoute>
              <SettingsSchedulesLayout />
            </ProtectedRoute>
          }
        >
          <Route path="shifts" element={<Turnos />} />
          <Route path="saved" element={<TurnosGuardados />} />
          <Route path="night" element={<TurnosNocturnos />} />
          <Route path="rotating" element={<TurnosRotativos />} />
          <Route path="policies" element={<PoliticasLaborales />} />
          <Route path="workday" element={<GestionJornadaLaboral />} />
        </Route>

        {/* Legacy Schedule Routes - HTTP 301 Redirects */}
        <Route path="/turnos" element={<Navigate to="/settings/schedules/shifts" replace />} />
        <Route path="/turnos-guardados" element={<Navigate to="/settings/schedules/saved" replace />} />
        <Route path="/turnos-nocturnos" element={<Navigate to="/settings/schedules/night" replace />} />
        <Route path="/turnos-rotativos" element={<Navigate to="/settings/schedules/rotating" replace />} />
        <Route path="/politicas-laborales" element={<Navigate to="/settings/schedules/policies" replace />} />
        <Route path="/gestion-jornada-laboral/crear" element={<Navigate to="/settings/schedules/workday" replace />} />

        <Route path="/configuracion-legacy" element={<ProtectedRoute><ConfigurationLegacy /></ProtectedRoute>} />
        <Route path="/ausencias" element={<ProtectedRoute><Ausencias /></ProtectedRoute>} />
        <Route path="/exportar" element={<ProtectedRoute><Exportar /></ProtectedRoute>} />
        
        {/* Help - Protected routes */}
        <Route path="/ayuda" element={<ProtectedRoute><Ayuda /></ProtectedRoute>} />
        <Route path="/faq" element={<ProtectedRoute><FAQ /></ProtectedRoute>} />
        
        {/* Super Admin Profile - Protected route */}
        <Route path="/perfil-admin" element={<ProtectedRoute><PerfilAdmin /></ProtectedRoute>} />
        
        {/* Activity Log - Protected route */}
        <Route path="/activity" element={<ProtectedRoute><Activity /></ProtectedRoute>} />
        
        {/* User Preferences - Protected route */}
        <Route path="/mis-preferencias" element={<ProtectedRoute><MisPreferencias /></ProtectedRoute>} />
        
        
        {/* Old TurnoSmart - Protected route */}
        <Route path="/old-turnosmart" element={<ProtectedRoute><MainLayout><OldTurnosmart /></MainLayout></ProtectedRoute>} />
        
        {/* Public Views */}
        <Route path="/turno/:id" element={<TurnoPublicView />} />
        
        {/* Redirect deprecated routes */}
        <Route path="/perfil" element={<Navigate to="/dashboard" replace />} />
        <Route path="/profile" element={<Navigate to="/dashboard" replace />} />
        
        {/* Admin Routes - Protected and role-based */}
        <Route 
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminDashboard />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin/user-management"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminUserManagement />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin/stats"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminStats />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        <Route 
          path="/admin/settings"
          element={
            <ProtectedRoute>
              <AdminRoute>
                <AdminSettings />
              </AdminRoute>
            </ProtectedRoute>
          }
        />
        
        {/* Catch-all route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
};