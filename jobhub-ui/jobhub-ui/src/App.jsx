import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext'
import AuthLayout from './components/AuthLayout'
import CandidateLayout from './components/CandidateLayout'
import RecruiterLayout from './components/RecruiterLayout'
import RequireAuth, { homeFor } from './components/RequireAuth'
import ComingSoon from './components/ComingSoon'

import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import CompaniesDirectory from './pages/public/CompaniesDirectory'
import Landing from './pages/public/Landing'

import CandidateDashboard from './pages/candidate/CandidateDashboard'
import MyApplications from './pages/candidate/MyApplications'
import CandidateProfile from './pages/candidate/CandidateProfile'
import Jobs from './pages/candidate/Jobs'
import Resume from './pages/candidate/Resume'
import AiChatAssistant from './pages/candidate/AiChatAssistant'

import RecruiterDashboard from './pages/recruiter/RecruiterDashboard'
import PostJob from './pages/recruiter/PostJob'
import MyJobs from './pages/recruiter/MyJobs'
import RecruiterApplications from './pages/recruiter/RecruiterApplications'
import Candidates from './pages/recruiter/Candidates'
import Analytics from './pages/recruiter/Analytics'
import RecruiterCompanyProfile from './pages/recruiter/RecruiterCompanyProfile'

function Home() {
  const { user } = useAuth()
  return user ? <Navigate to={homeFor(user)} replace /> : <Landing />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      {/* public */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Route>
      <Route path="/companies" element={<CompaniesDirectory />} />

      {/* candidate workspace */}
      <Route element={<RequireAuth role="candidate" />}>
        <Route element={<CandidateLayout />}>
          <Route path="/candidate/dashboard" element={<CandidateDashboard />} />
          <Route path="/candidate/applications" element={<MyApplications />} />
          <Route path="/candidate/profile" element={<CandidateProfile />} />
          <Route path="/candidate/resume" element={<Resume />} />
          <Route path="/candidate/assistant" element={<AiChatAssistant />} />
          {/* no screen in the Stitch export for these yet */}
          <Route path="/candidate/jobs" element={<Jobs />} />
          <Route path="/candidate/saved" element={<Jobs savedOnly />} />
          <Route path="/candidate/recommendations" element={<Jobs recommendedOnly />} />
          <Route path="/candidate/settings" element={<ComingSoon />} />
        </Route>
      </Route>

      {/* recruiter workspace */}
      <Route element={<RequireAuth role="recruiter" />}>
        <Route element={<RecruiterLayout />}>
          <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
          <Route path="/recruiter/post-job" element={<PostJob />} />
          <Route path="/recruiter/jobs" element={<MyJobs />} />
          <Route path="/recruiter/applications" element={<RecruiterApplications />} />
          <Route path="/recruiter/candidates" element={<Candidates />} />
          <Route path="/recruiter/analytics" element={<Analytics />} />
          <Route path="/recruiter/company" element={<RecruiterCompanyProfile />} />
          <Route path="/recruiter/assistant" element={<AiChatAssistant role="recruiter" />} />
          <Route path="/recruiter/settings" element={<ComingSoon />} />
        </Route>
      </Route>

      <Route path="*" element={<Home />} />
    </Routes>
  )
}
