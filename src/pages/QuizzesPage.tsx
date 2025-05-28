
import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QuizTypes from "@/components/quiz/QuizTypes";
import { quizzes } from "@/services/mockData";
import FeaturedQuiz from "@/components/quiz/FeaturedQuiz";
import QuizSearch from "@/components/quiz/QuizSearch";
import QuizList from "@/components/quiz/QuizList";

interface QuizzesPageProps {
  initialTab?: string;
  initialCategory?: string;
}

const QuizzesPage = ({ initialTab = "all", initialCategory = "" }: QuizzesPageProps) => {
  const location = useLocation();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(initialCategory || "");
  const [selectedDifficulty, setSelectedDifficulty] = useState("");
  const [activeTab, setActiveTab] = useState(initialTab);
  
  const difficulties = ["Easy", "Medium", "Hard"];
  
  // Set initial values based on URL or props
  useEffect(() => {
    // Check if we came from a specific quiz type
    if (location.pathname.includes('/quizzes/')) {
      const path = location.pathname.split('/').pop();
      if (path) {
        setActiveTab(initialTab);
        if (initialCategory) {
          setSelectedCategory(initialCategory);
        }
      }
    }
  }, [location.pathname, initialTab, initialCategory]);
  
  // Filter quizzes based on search and filters
  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesSearch = 
      searchTerm === "" || 
      quiz.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      quiz.description.toLowerCase().includes(searchTerm.toLowerCase());
      
    const matchesCategory = 
      selectedCategory === "" || selectedCategory === "all" ||
      quiz.category === selectedCategory;
      
    const matchesDifficulty = 
      selectedDifficulty === "" || selectedDifficulty === "all" ||
      quiz.difficulty === selectedDifficulty;
      
    return matchesSearch && matchesCategory && matchesDifficulty;
  });
  
  // Group article quizzes separately
  const topicQuizzes = filteredQuizzes.filter((quiz) => !quiz.articleId);
  const articleQuizzes = filteredQuizzes.filter((quiz) => quiz.articleId);
  
  // Featured quiz (can be your Quiz of the Day)
  const featuredQuiz = quizzes.find(quiz => 
    (quiz as any).isFeatured === true
  ) || quizzes[0];

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCategory("all");
    setSelectedDifficulty("all");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Quizzes</h1>
          <p className="text-muted-foreground">
            Test your knowledge with our collection of quizzes on various topics or take quizzes based on specific news articles.
          </p>
        </div>
        
        {/* Featured Quiz (Quiz of the Day) */}
        {featuredQuiz && <FeaturedQuiz quiz={featuredQuiz} />}
        
        {/* Quiz Types */}
        <section className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Quiz Types</h2>
          <QuizTypes />
        </section>
        
        {/* Search and Filters */}
        <QuizSearch
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          selectedDifficulty={selectedDifficulty}
          setSelectedDifficulty={setSelectedDifficulty}
          difficulties={difficulties}
        />
        
        {/* All Quizzes */}
        <QuizList
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          filteredQuizzes={filteredQuizzes}
          topicQuizzes={topicQuizzes}
          articleQuizzes={articleQuizzes}
          clearFilters={clearFilters}
        />
      </main>
      <Footer />
    </div>
  );
};

export default QuizzesPage;
