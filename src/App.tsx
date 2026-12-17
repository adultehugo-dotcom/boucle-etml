import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProgressProvider } from './context/ProgressContext';
import { SessionProvider } from './context/SessionContext';
import { TeacherProvider } from './context/TeacherContext';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { ModulesPage } from './pages/ModulesPage';
import { ModulePage } from './pages/ModulePage';
import { LessonPage } from './pages/LessonPage';
import { PracticePage } from './pages/PracticePage';
import { SessionPage } from './pages/SessionPage';
import { ReviewPage } from './pages/ReviewPage';
import { LabPage } from './pages/LabPage';
import { ProgressPage } from './pages/ProgressPage';

export default function App() {
  return (
    <HashRouter>
      <ProgressProvider>
        <SessionProvider>
          <TeacherProvider>
            <Routes>
              <Route element={<Layout />}>
                <Route path="/" element={<HomePage />} />
                <Route path="/parcours" element={<ModulesPage />} />
                <Route path="/parcours/:moduleId" element={<ModulePage />} />
                <Route path="/parcours/:moduleId/lecon/:lessonId" element={<LessonPage />} />
                <Route path="/entrainement" element={<PracticePage />} />
                <Route path="/session" element={<SessionPage />} />
                <Route path="/revisions" element={<ReviewPage />} />
                <Route path="/atelier" element={<LabPage />} />
                <Route path="/progres" element={<ProgressPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Route>
            </Routes>
          </TeacherProvider>
        </SessionProvider>
      </ProgressProvider>
    </HashRouter>
  );
}
