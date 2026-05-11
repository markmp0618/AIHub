import React, { Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Toaster } from '@/components/ui/toaster';
import { ChatbotProvider } from './contexts/ChatbotContext';
import { FloatingActionGroup } from './components/layout/FloatingActionGroup';
import { Skeleton } from '@/components/ui/skeleton';

// Lazy load all pages for code splitting
const NewHome = React.lazy(() => import('./pages/NewHome'));
const Guides = React.lazy(() => import('./pages/Guides'));
const GuideDetail = React.lazy(() => import('./pages/GuideDetail'));
const Community = React.lazy(() => import('./pages/Community'));
const PostDetail = React.lazy(() => import('./pages/PostDetail'));
const NewPost = React.lazy(() => import('./pages/NewPost'));
const EditPost = React.lazy(() => import('./pages/EditPost'));
const Bookmarks = React.lazy(() => import('./pages/Bookmarks'));
const PromptEngineering = React.lazy(() => import('./pages/PromptEngineering'));
const Tools = React.lazy(() => import('./pages/Tools'));
const ToolDetail = React.lazy(() => import('./pages/ToolDetail'));
const ToolCompare = React.lazy(() => import('./pages/ToolCompare'));
const Auth = React.lazy(() => import('./pages/Auth'));
const Profile = React.lazy(() => import('./pages/Profile'));
const About = React.lazy(() => import('./pages/About'));
const Team = React.lazy(() => import('./pages/Team'));
const Careers = React.lazy(() => import('./pages/Careers'));
const Contact = React.lazy(() => import('./pages/Contact'));
const Help = React.lazy(() => import('./pages/Help'));
const Faq = React.lazy(() => import('./pages/Faq'));
const Feedback = React.lazy(() => import('./pages/Feedback'));
const Terms = React.lazy(() => import('./pages/Terms'));
const Privacy = React.lazy(() => import('./pages/Privacy'));
const Cookies = React.lazy(() => import('./pages/Cookies'));
const NotFound = React.lazy(() => import('./pages/NotFound'));
const PresetStore = React.lazy(() => import('./pages/PresetStore'));
const SuggestTool = React.lazy(() => import('./pages/SuggestTool'));
const MyTools = React.lazy(() => import('./pages/MyTools'));
const PaymentSuccess = React.lazy(() => import('./pages/payment/PaymentSuccess'));
const PaymentFail = React.lazy(() => import('./pages/payment/PaymentFail'));
const WorkflowDetail = React.lazy(() => import('./pages/WorkflowDetail'));
const SellPreset = React.lazy(() => import('./pages/SellPreset'));
const CreatorDashboard = React.lazy(() => import('./pages/CreatorDashboard'));
const MyPurchases = React.lazy(() => import('./pages/MyPurchases'));
const Leaderboard = React.lazy(() => import('./pages/Leaderboard'));
const GuideBuilderLayout = React.lazy(
  () => import('./components/guide-builder/GuideBuilderLayout')
);

// Admin pages (lazy loaded separately)
const AdminHub = React.lazy(() => import('./pages/admin/AdminHub'));
const ToolProposals = React.lazy(() => import('./pages/admin/ToolProposals'));
const FeedbackDashboard = React.lazy(() => import('./pages/admin/FeedbackDashboard'));
const SubmissionList = React.lazy(() => import('./pages/admin/SubmissionList'));
const SubmissionDetail = React.lazy(() => import('./pages/admin/SubmissionDetail'));
const GuideSubmissionList = React.lazy(() => import('./pages/admin/GuideSubmissionList'));
const GuideSubmissionDetail = React.lazy(() => import('./pages/admin/GuideSubmissionDetail'));
const RevenueDashboard = React.lazy(() => import('./pages/admin/RevenueDashboard'));

// Route guards - loaded synchronously as they are small and needed early
import ProtectedRoute from './components/ui/protected-route';
import AdminRoute from './components/ui/admin-route';

// Page loading fallback component
const PageLoader = () => (
  <div className="min-h-screen bg-background flex items-center justify-center">
    <div className="w-full max-w-md space-y-4 p-8">
      <Skeleton className="h-8 w-3/4 mx-auto" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-5/6" />
      <Skeleton className="h-32 w-full" />
    </div>
  </div>
);

function App() {
  return (
    <ChatbotProvider>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<NewHome />} />
          <Route path="/guides" element={<Guides />} />
          <Route path="/guides/:id" element={<GuideDetail />} />
          {/* Guidebook 라우팅 (Tools/ToolDetail/GuideDetail 재사용) */}
          <Route path="/guidebook" element={<Tools />} />
          <Route path="/guidebook/:id" element={<ToolDetail />} />
          <Route path="/guidebook/:toolId/:id" element={<GuideDetail />} />

          {/* 새로운 가이드북 디자인 라우트 */}
          <Route
            path="/guide/new"
            element={
              <AdminRoute>
                <GuideBuilderLayout />
              </AdminRoute>
            }
          />

          <Route path="/payment/success" element={<PaymentSuccess />} />
          <Route path="/payment/fail" element={<PaymentFail />} />

          <Route path="/workflows/:id" element={<WorkflowDetail />} />
          <Route path="/presets" element={<PresetStore />} />
          <Route path="/sell-preset" element={<SellPreset />} />
          <Route
            path="/creator-dashboard"
            element={
              <ProtectedRoute>
                <CreatorDashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/my-purchases"
            element={
              <ProtectedRoute>
                <MyPurchases />
              </ProtectedRoute>
            }
          />
          <Route path="/community" element={<Community />} />
          <Route path="/community/:id" element={<PostDetail />} />
          <Route
            path="/community/new"
            element={
              <ProtectedRoute>
                <NewPost />
              </ProtectedRoute>
            }
          />
          <Route
            path="/community/edit/:id"
            element={
              <ProtectedRoute>
                <EditPost />
              </ProtectedRoute>
            }
          />
          <Route
            path="/bookmarks"
            element={
              <ProtectedRoute>
                <Bookmarks />
              </ProtectedRoute>
            }
          />
          <Route path="/prompt-engineering" element={<PromptEngineering />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/tools" element={<Tools />} />
          <Route
            path="/tools/suggest"
            element={
              <ProtectedRoute>
                <SuggestTool />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminRoute>
                <AdminHub />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/proposals"
            element={
              <AdminRoute>
                <ToolProposals />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/feedback"
            element={
              <AdminRoute>
                <FeedbackDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/submissions"
            element={
              <AdminRoute>
                <SubmissionList />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/submissions/:id"
            element={
              <AdminRoute>
                <SubmissionDetail />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/guide-submissions"
            element={
              <AdminRoute>
                <GuideSubmissionList />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/guide-submissions/:id"
            element={
              <AdminRoute>
                <GuideSubmissionDetail />
              </AdminRoute>
            }
          />
          <Route
            path="/admin/revenue"
            element={
              <AdminRoute>
                <RevenueDashboard />
              </AdminRoute>
            }
          />
          <Route
            path="/my-tools"
            element={
              <ProtectedRoute>
                <MyTools />
              </ProtectedRoute>
            }
          />
          <Route path="/tools/:id" element={<ToolDetail />} />
          <Route path="/tools/compare" element={<ToolCompare />} />
          <Route path="/auth" element={<Auth />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/help" element={<Help />} />
          <Route path="/faq" element={<Faq />} />
          <Route path="/feedback" element={<Feedback />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <FloatingActionGroup />
      <Toaster />
    </ChatbotProvider>
  );
}

export default App;
