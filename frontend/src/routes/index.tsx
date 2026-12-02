import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CustomThemeProvider } from "../contexts/ThemeContext";
import { AuthProvider } from "../contexts/AuthContext";
import { useAuth } from "../contexts/AuthContext";
import type { JSX } from "react";

import Home from "../pages/Home";
import Login from "../pages/Login";
import SignUp from "../pages/SignUp";
import LandingPage from "../pages/LandingPage";
import Profile from "../pages/Profile";
import Materials from "../pages/Materials";
import NewProject from "../pages/NewProject";
import Dashboard from "../pages/Dashboard";
import Donations from "../pages/Donations";
import ProjectPermissions from "../pages/ProjectPermissions";
import ProjectEdit from "../pages/ProjectEdit";
import ForgotPassword from "../pages/ForgotPassword";
import ResetPassword from "../pages/ResetPassword";
import VerifyEmail from "../pages/VerifyEmail";
import { ProjectProvider } from "../contexts/ProjectContext";

import styled from "styled-components";

const ProtectedRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return null;
  }

  if (isAuthenticated) {
    return <Navigate to="/home" replace />;
  }
  return children;
};

const GlobalContainer = styled.div`
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  background: ${({ theme }) => theme.background};
  color: ${({ theme }) => theme.text};
`;

const AppRoutes: React.FC = () => {
  return (
    <CustomThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <GlobalContainer>
            <ProjectProvider>
              <Routes>
                <Route
                  path="/project/:projectId/materials"
                  element={<Materials />}
                />
                <Route
                  path="/project/:projectId/permissions"
                  element={<ProjectPermissions />}
                />
                <Route
                  path="/project/:projectId/donations"
                  element={<Donations />}
                />
                <Route
                  path="/project/:projectId/dashboard"
                  element={<Dashboard />}
                />
                <Route
                  path="/project/:projectId/edit"
                  element={<ProjectEdit />}
                />
                <Route
                  path="/profile"
                  element={
                    <ProtectedRoute>
                      <Profile />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/home"
                  element={
                    <ProtectedRoute>
                      <Home />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/projects/new"
                  element={
                    <ProtectedRoute>
                      <NewProject />
                    </ProtectedRoute>
                  }
                />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route
                  path="/"
                  element={
                    <PublicRoute>
                      <LandingPage />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/login"
                  element={
                    <PublicRoute>
                      <Login />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/signup"
                  element={
                    <PublicRoute>
                      <SignUp />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/forgot-password"
                  element={
                    <PublicRoute>
                      <ForgotPassword />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/reset-password"
                  element={
                    <PublicRoute>
                      <ResetPassword />
                    </PublicRoute>
                  }
                />
                <Route
                  path="/verify-email"
                  element={<VerifyEmail />}
                />
              </Routes>
            </ProjectProvider>
          </GlobalContainer>
        </BrowserRouter>
      </AuthProvider>
    </CustomThemeProvider>
  );
};

export default AppRoutes;
