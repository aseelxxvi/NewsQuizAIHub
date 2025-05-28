
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/hooks/use-theme";

import Index from "./pages/Index";
import ArticlePage from "./pages/ArticlePage";
import QuizzesPage from "./pages/QuizzesPage";
import QuizPage from "./pages/QuizPage";
import BookmarksPage from "./pages/BookmarksPage";
import AuthPage from "./pages/AuthPage";
import ProfilePage from "./pages/ProfilePage";
import NotFound from "./pages/NotFound";
import CategoryPage from "./pages/CategoryPage";
import LeaderboardPage from "./pages/LeaderboardPage";
import AboutPage from "./pages/AboutPage";
import LatestPage from "./pages/LatestPage";
import ContactPage from "./pages/ContactPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/article/:id" element={<ArticlePage />} />
            <Route path="/category/:category" element={<CategoryPage />} />
            <Route path="/quizzes" element={<QuizzesPage />} />
            <Route path="/quizzes/current-affairs" element={<QuizzesPage initialTab="topic" initialCategory="World" />} />
            <Route path="/quizzes/categories" element={<QuizzesPage initialTab="topic" />} />
            <Route path="/quizzes/picture" element={<QuizzesPage initialTab="topic" initialCategory="Entertainment" />} />
            <Route path="/quizzes/true-false" element={<QuizzesPage initialTab="topic" initialCategory="Science" />} />
            <Route path="/quizzes/timeline" element={<QuizzesPage initialTab="topic" initialCategory="History" />} />
            <Route path="/quizzes/fill-blanks" element={<QuizzesPage initialTab="topic" initialCategory="Literature" />} />
            <Route path="/quiz/:id" element={<QuizPage />} />
            <Route path="/quiz/article/:articleId" element={<QuizPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/login" element={<AuthPage />} />
            <Route path="/register" element={<AuthPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/latest" element={<LatestPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
