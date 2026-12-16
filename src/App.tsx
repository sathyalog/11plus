import { useEffect } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Layout } from './components/layout'
import { useStore } from './lib/store'
import AboutPage from './pages/about'
import CountiesPage, { CountyDetail } from './pages/counties'
import { ExamReview, ExamRun, ExamsPage } from './pages/exams'
import HomePage from './pages/home'
import { LearnPage, TopicPage } from './pages/learn'
import LoginPage from './pages/login'
import Onboarding from './pages/onboarding'
import ParentPage from './pages/parent'
import WorksheetsPage from './pages/worksheets'
import { SpellingRun, SpellingsPage } from './pages/spellings'
import { VocabularyPage, VocabularySetPage } from './pages/vocabulary'
import GuidePage from './pages/guide'
import WritingPage from './pages/writing'
import { MistakesPage, ProgressPage } from './pages/insights'
import { MistakesRun, PracticePage, PracticeRun } from './pages/practice'
import PlanPage from './pages/plan'
import { SchoolDetail, SchoolsPage } from './pages/schools'

function Loading() {
  return <div className="flex min-h-screen items-center justify-center text-xl font-bold text-muted-foreground">🛰️ Loading…</div>
}

function Protected({ children }: { children: React.ReactNode }) {
  const { me, ready } = useStore()
  if (!ready) return <Loading />
  if (!me) return <Navigate to="/login" replace />
  if (!me.onboarded) return <Navigate to="/welcome" replace />
  return <Layout>{children}</Layout>
}

export default function App() {
  const { me, ready } = useStore()
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/welcome" element={!ready ? <Loading /> : me ? <Onboarding /> : <Navigate to="/login" replace />} />
      <Route path="/" element={<Protected><HomePage /></Protected>} />
      <Route path="/about" element={<Protected><AboutPage /></Protected>} />
      <Route path="/counties" element={<Protected><CountiesPage /></Protected>} />
      <Route path="/counties/:id" element={<Protected><CountyDetail /></Protected>} />
      <Route path="/schools" element={<Protected><SchoolsPage /></Protected>} />
      <Route path="/schools/:id" element={<Protected><SchoolDetail /></Protected>} />
      <Route path="/plan" element={<Protected><PlanPage /></Protected>} />
      <Route path="/learn" element={<Protected><LearnPage /></Protected>} />
      <Route path="/learn/:topicId" element={<Protected><TopicPage /></Protected>} />
      <Route path="/practice" element={<Protected><PracticePage /></Protected>} />
      <Route path="/practice/:topicId" element={<Protected><PracticeRun /></Protected>} />
      <Route path="/spellings" element={<Protected><SpellingsPage /></Protected>} />
      <Route path="/spellings/:year/:level" element={<Protected><SpellingRun /></Protected>} />
      <Route path="/vocabulary" element={<Protected><VocabularyPage /></Protected>} />
      <Route path="/vocabulary/:setId" element={<Protected><VocabularySetPage /></Protected>} />
      <Route path="/mistakes" element={<Protected><MistakesPage /></Protected>} />
      <Route path="/mistakes/practise" element={<Protected><MistakesRun /></Protected>} />
      <Route path="/progress" element={<Protected><ProgressPage /></Protected>} />
      <Route path="/guide" element={<Protected><GuidePage /></Protected>} />
      <Route path="/writing" element={<Protected><WritingPage /></Protected>} />
      <Route path="/worksheets" element={<Protected><WorksheetsPage /></Protected>} />
      <Route path="/exams" element={<Protected><ExamsPage /></Protected>} />
      <Route path="/exams/:examId" element={<Protected><ExamRun /></Protected>} />
      <Route path="/exams/review/:attemptId" element={<Protected><ExamReview /></Protected>} />
      <Route path="/parent" element={<Protected><ParentPage /></Protected>} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
