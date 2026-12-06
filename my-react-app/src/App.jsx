import { BrowserRouter, Routes, Route } from "react-router-dom";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Home from "./pages/Home";
import Opportunities from "./pages/Opportunities";
import Resources from "./pages/Resources";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Mentorship from "./pages/Mentorship";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";
import SavedOpportunities from "./pages/SavedOpportunities";
import Applications from "./pages/Applications";
import Notifications from "./pages/Notifications";
import CareerGuidance from "./pages/CareerGuidance";
import HelpFAQ from "./pages/HelpFAQ";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsOfUse from "./pages/TermsOfUse";
import LearningProgress from "./pages/LearningProgress";
import MentorDetails from "./pages/MentorDetails";
import OpportunityDetails from "./pages/OpportunityDetails";
import ResourceDetails from "./pages/ResourceDetails";
import ApplicationForm from "./pages/ApplicationForm";
import RequestMentorship from "./pages/RequestMentorship";
import MentorshipConfirmation from "./pages/MentorshipConfirmation";
import MentorDashboard from "./pages/MentorDashboard";

import "./frontend-design.css";

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          {/* Public pages */}
          <Route path="/" element={<Home />} />
          <Route path="/opportunities" element={<Opportunities />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/mentorship" element={<Mentorship />} />

          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/forgot-password"
            element={<ForgotPassword />}
          />

          <Route
            path="/career-guidance"
            element={<CareerGuidance />}
          />
          <Route path="/help" element={<HelpFAQ />} />
          <Route
            path="/privacy-policy"
            element={<PrivacyPolicy />}
          />
          <Route path="/terms" element={<TermsOfUse />} />

          {/* Public detail pages */}
          <Route
            path="/mentor-details/:id"
            element={<MentorDetails />}
          />
          <Route
            path="/opportunity-details/:id"
            element={<OpportunityDetails />}
          />
          <Route
            path="/resource-details/:id"
            element={<ResourceDetails />}
          />

          {/* Protected pages */}
          <Route element={<ProtectedRoute />}>
          {/* Student protected pages */}
<Route element={<ProtectedRoute allowedRole="user" />}>
  <Route path="/dashboard" element={<Dashboard />} />
  <Route path="/profile" element={<Profile />} />
  <Route path="/settings" element={<Settings />} />

  <Route path="/saved-opportunities" element={<SavedOpportunities />} />
  <Route path="/applications" element={<Applications />} />
  <Route path="/notifications" element={<Notifications />} />
  <Route path="/learning-progress" element={<LearningProgress />} />

  <Route path="/application-form" element={<ApplicationForm />} />
  <Route path="/request-mentorship" element={<RequestMentorship />} />
  <Route path="/mentorship-confirmation" element={<MentorshipConfirmation />} />
</Route>

{/* Mentor protected pages */}
<Route element={<ProtectedRoute allowedRole="mentor" />}>
  <Route
    path="/mentor-dashboard"
    element={<MentorDashboard />}
  />
</Route>
          </Route>
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;