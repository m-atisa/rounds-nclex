import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { MotionConfig } from 'motion/react';
import { RouterProvider, createHashRouter } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Learn, ModulePage, TopicPage, UnitPage } from './pages/Learn';
import { UNITS, UNIT_ALIASES } from './data';
import { Flashcards } from './pages/Flashcards';
import { PracticeBuilder } from './pages/Practice';
import { DosagePage } from './pages/Dosage';
import { ExamBuilder } from './pages/Exam';
import { SessionPage } from './pages/Session';
import { Results } from './pages/Results';
import { Bank } from './pages/Bank';
import { ProgressPage } from './pages/Progress';
import { Vocab } from './pages/Vocab';
import { FinalTestPage } from './pages/FinalTest';
import { ConceptMapPage } from './pages/ConceptMap';
import { FilePage, FilesPage, LessonFilesPage } from './pages/Files';
import { EpisodePage, ListenPage } from './pages/Listen';
import { NotFound } from './pages/NotFound';
import { Crash } from './pages/Crash';
import './styles/app.css';

// Hash routing keeps deep links working on static hosting (GitHub Pages) without server rewrites.
const router = createHashRouter([
  {
    element: <Layout />,
    errorElement: <Crash />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/learn', element: <Learn /> },
      ...UNITS.map((u) => ({ path: `/learn/${u.slug}`, element: <UnitPage slug={u.slug} /> })),
      ...Object.keys(UNIT_ALIASES).map((slug) => ({ path: `/learn/${slug}`, element: <UnitPage slug={slug} /> })),
      { path: '/learn/:moduleId', element: <ModulePage /> },
      { path: '/learn/:moduleId/:topicId', element: <TopicPage /> },
      { path: '/learn/:moduleId/:topicId/map', element: <ConceptMapPage /> },
      { path: '/learn/:moduleId/:topicId/files', element: <LessonFilesPage /> },
      { path: '/learn/:moduleId/:topicId/listen', element: <EpisodePage /> },
      { path: '/listen', element: <ListenPage /> },
      { path: '/files', element: <FilesPage /> },
      { path: '/files/:docId', element: <FilePage /> },
      { path: '/flashcards', element: <Flashcards /> },
      { path: '/practice', element: <PracticeBuilder /> },
      { path: '/dosage', element: <DosagePage /> },
      { path: '/exam', element: <ExamBuilder /> },
      { path: '/session', element: <SessionPage /> },
      { path: '/results/:id', element: <Results /> },
      { path: '/questions', element: <Bank /> },
      { path: '/progress', element: <ProgressPage /> },
      { path: '/vocab', element: <Vocab /> },
      { path: '/final-test', element: <FinalTestPage /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MotionConfig reducedMotion="user">
      <RouterProvider router={router} />
    </MotionConfig>
  </StrictMode>,
);
