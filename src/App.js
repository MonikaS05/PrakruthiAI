import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Landing    from "./pages/Landing";
import Onboarding from "./pages/Onboarding";
import Dashboard  from "./pages/Dashboard";
import YogaStudio from "./pages/YogaStudio";
import Remedies   from "./pages/Remedies";
import Nutrition  from "./pages/Nutrition";
import ZenTracker from "./pages/ZenTracker";

const getUser    = () => JSON.parse(localStorage.getItem('prakriti_user')    || 'null');
const getProfile = () => JSON.parse(localStorage.getItem('prakriti_profile') || 'null');

const PrivateRoute = ({ children }) => {
  if (!getUser()) return <Navigate to="/" replace />;
  return children;
};

const AppRoute = ({ children }) => {
  if (!getUser())    return <Navigate to="/" replace />;
  if (!getProfile()) return <Navigate to="/onboarding" replace />;
  return children;
};

// ✅ Extracted into its own component — evaluated once, no inline conditional JSX
const OnboardingRoute = () => {
  if (!getUser())    return <Navigate to="/" replace />;
  if (getProfile())  return <Navigate to="/dashboard" replace />;

  return (
    <Onboarding onComplete={(result) => {
      localStorage.setItem('prakriti_profile', JSON.stringify(result));
      window.location.href = '/dashboard';
    }} />
  );
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/"            element={<Landing />} />
        <Route path="/onboarding"  element={<OnboardingRoute />} />

        <Route path="/dashboard" element={
          <AppRoute><Dashboard  userProfile={getProfile()} /></AppRoute>
        } />
        <Route path="/yoga" element={
          <AppRoute><YogaStudio userProfile={getProfile()} /></AppRoute>
        } />
        <Route path="/remedies" element={
          <AppRoute><Remedies   userProfile={getProfile()} /></AppRoute>
        } />
        <Route path="/nutrition" element={
          <AppRoute><Nutrition  userProfile={getProfile()} /></AppRoute>
        } />
        <Route path="/zen" element={
          <AppRoute><ZenTracker userProfile={getProfile()} /></AppRoute>
        } />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;