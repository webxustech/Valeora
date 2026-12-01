import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LightModeProvider } from './context/LightModeContext';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { SiteLayout } from './components/layout/SiteLayout';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

function RouteFallback() {
  return <div className="ground-light min-h-screen" aria-busy="true" />;
}

export default function App() {
  return (
    <ErrorBoundary>
      <LightModeProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<SiteLayout />}>
              <Route index element={<HomePage />} />
              <Route
                path="about"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <AboutPage />
                  </Suspense>
                }
              />
              <Route
                path="services"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ServicesPage />
                  </Suspense>
                }
              />
              <Route
                path="projects"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ProjectsPage />
                  </Suspense>
                }
              />
              <Route
                path="projects/:slug"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ProjectDetailPage />
                  </Suspense>
                }
              />
              <Route
                path="contact"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <ContactPage />
                  </Suspense>
                }
              />
              <Route
                path="*"
                element={
                  <Suspense fallback={<RouteFallback />}>
                    <NotFoundPage />
                  </Suspense>
                }
              />
            </Route>
          </Routes>
        </BrowserRouter>
      </LightModeProvider>
    </ErrorBoundary>
  );
}
