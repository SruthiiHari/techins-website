import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import Layout from '@/components/Layout';
import NotFoundPage from '@/pages/NotFoundPage';
import HomePage from '@/pages/HomePage';
import AboutPage from '@/pages/AboutPage';
import SectorPage from '@/pages/SectorPage';
import { CoursesPage, CourseDetailPage } from '@/pages/CoursesPage';
import JoinPage from '@/pages/JoinPage';
import ParticipatePage from '@/pages/ParticipatePage';
import ContactPage from '@/pages/ContactPage';
import { PrivacyPage, TermsPage, DisclaimerPage } from '@/pages/LegalPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/systins" element={<SectorPage sectorId="systins" />} />
          <Route path="/resins" element={<SectorPage sectorId="resins" />} />
          <Route path="/innovins" element={<SectorPage sectorId="innovins" />} />
          <Route path="/edutins" element={<SectorPage sectorId="edutins" />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:slug" element={<CourseDetailPage />} />
          <Route path="/insights" element={<Navigate to="/courses" replace />} />
          <Route path="/join" element={<JoinPage />} />
          <Route path="/students" element={<ParticipatePage pageId="students" />} />
          <Route path="/internships" element={<ParticipatePage pageId="internships" />} />
          <Route path="/campus-ambassador" element={<ParticipatePage pageId="campus-ambassador" />} />
          <Route path="/contributors" element={<ParticipatePage pageId="contributors" />} />
          <Route path="/careers" element={<ParticipatePage pageId="careers" />} />
          <Route path="/research-collaboration" element={<ParticipatePage pageId="research-collaboration" />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />
          {/* Retired routes → their new home under the locked navigation */}
          <Route path="/research" element={<Navigate to="/resins" replace />} />
          <Route path="/technology" element={<Navigate to="/systins" replace />} />
          <Route path="/innovation" element={<Navigate to="/innovins" replace />} />
          <Route path="/programs" element={<Navigate to="/edutins" replace />} />
          <Route path="/what-we-do" element={<Navigate to="/#sectors" replace />} />
          <Route path="/partnerships" element={<Navigate to="/join" replace />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
