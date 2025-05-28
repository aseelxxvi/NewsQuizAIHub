
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import QuizHeader from "@/components/quiz/QuizHeader";
import QuizResults from "@/components/quiz/QuizResults";
import { getQuizById, getQuizByArticleId, getArticleById } from "@/services/mockData";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

interface AnswerData {
  selected: string | string[];
  isCorrect: boolean;
}

const QuizPage = () => {
  const { id, articleId } = useParams<{ id?: string; articleId?: string }>();
  const navigate = useNavigate();
  
  const [quiz, setQuiz] = useState<any>(null);
  const [article, setArticle] = useState<any>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerData>>({});
  const [isFinished, setIsFinished] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [endTime, setEndTime] = useState<Date | null>(null);
  
  useEffect(() => {
    const loadData = async () => {
      let fetchedQuiz = null;
      
      if (id) {
        fetchedQuiz = getQuizById(id);
      } else if (articleId) {
        fetchedQuiz = getQuizByArticleId(articleId);
        const fetchedArticle = getArticleById(articleId);
        setArticle(fetchedArticle);
      }
      
      if (fetchedQuiz) {
        setQuiz(fetchedQuiz);
        setIsLoading(false);
        setStartTime(new Date());
      } else {
        toast.error("Quiz not found", { description: "The requested quiz could not be found." });
        navigate("/quizzes");
      }
    };
    
    loadData();
  }, [id, articleId, navigate]);
  
  const handleAnswer = (questionId: string, selectedOption: string | string[], isCorrect: boolean) => {
    setAnswers({
      ...answers,
      [questionId]: { selected: selectedOption, isCorrect },
    });
  };
  
  const handleNext = () => {
    if (currentQuestionIndex < (quiz?.questions.length || 0) - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setIsFinished(true);
      setEndTime(new Date());
    }
  };
  
  const handleRestart = () => {
    setCurrentQuestionIndex(0);
    setAnswers({});
    setIsFinished(false);
    setStartTime(new Date());
    setEndTime(null);
  };
  
  const handleBack = () => {
    navigate(-1);
  };
  
  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="animate-pulse-light">Loading quiz...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!quiz || !quiz.questions || quiz.questions.length === 0) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="mb-6">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={handleBack}
              className="flex items-center"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Quizzes
            </Button>
          </div>
          <div className="flex items-center justify-center min-h-[50vh]">
            <div>No questions available for this quiz.</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const currentQuestion = quiz.questions[currentQuestionIndex];

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleBack}
            className="flex items-center"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Quizzes
          </Button>
        </div>
        
        <div className="max-w-4xl mx-auto">
          {!isFinished ? (
            <div className="space-y-6">
              <QuizHeader 
                title={quiz.title}
                category={quiz.category}
                difficulty={quiz.difficulty}
                currentQuestionIndex={currentQuestionIndex}
                totalQuestions={quiz.questions.length}
                article={article}
                onReviewArticle={(articleId) => navigate(`/article/${articleId}`)}
              />
              
              <div className="w-full bg-muted h-2 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-primary"
                  style={{ width: `${((currentQuestionIndex + 1) / quiz.questions.length) * 100}%` }}
                />
              </div>
              
              <QuizQuestion
                question={currentQuestion}
                onAnswer={handleAnswer}
                onNext={handleNext}
                isLast={currentQuestionIndex === quiz.questions.length - 1}
                showTimer={true}
              />
            </div>
          ) : (
            <QuizResults 
              quiz={quiz}
              answers={answers}
              startTime={startTime}
              endTime={endTime}
              onRestart={handleRestart}
              onNavigateToQuizzes={() => navigate("/quizzes")}
            />
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default QuizPage;
