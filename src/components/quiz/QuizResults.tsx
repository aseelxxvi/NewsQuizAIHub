
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Trophy, RotateCcw, Save } from "lucide-react";
import ShareResults from "./ShareResults";
import { Question } from "./QuizQuestion";
import { toast } from "sonner";

interface QuizResultsProps {
  quiz: {
    id: string;
    title: string;
    questions: Question[];
  };
  answers: Record<string, { selected: string | string[]; isCorrect: boolean }>;
  startTime: Date | null;
  endTime: Date | null;
  onRestart: () => void;
  onNavigateToQuizzes: () => void;
}

const QuizResults = ({
  quiz,
  answers,
  startTime,
  endTime,
  onRestart,
  onNavigateToQuizzes,
}: QuizResultsProps) => {
  const calculateResults = () => {
    const totalQuestions = quiz.questions.length;
    const correctAnswers = Object.values(answers).filter((a) => a.isCorrect).length;
    const score = Math.round((correctAnswers / totalQuestions) * 100);
    
    let timeTaken = "N/A";
    if (startTime && endTime) {
      const timeInSeconds = Math.round((endTime.getTime() - startTime.getTime()) / 1000);
      const minutes = Math.floor(timeInSeconds / 60);
      const seconds = timeInSeconds % 60;
      timeTaken = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    }
    
    return {
      totalQuestions,
      correctAnswers,
      score,
      timeTaken,
    };
  };

  const getFeedback = (score: number) => {
    if (score >= 90) return "Outstanding! You're a true expert!";
    if (score >= 80) return "Excellent! You really know your stuff!";
    if (score >= 70) return "Great job! You have strong knowledge in this area!";
    if (score >= 60) return "Good effort! You have a solid understanding!";
    if (score >= 50) return "Not bad! You've got the basics down.";
    return "Keep learning! You'll improve with practice.";
  };

  const saveToHistory = () => {
    try {
      const results = calculateResults();
      
      const historyItem = {
        quizId: quiz.id,
        date: new Date().toISOString(),
        score: results.correctAnswers,
        totalQuestions: results.totalQuestions,
      };
      
      const existingHistory = JSON.parse(localStorage.getItem('quizHistory') || '[]');
      const updatedHistory = [historyItem, ...existingHistory].slice(0, 50);
      
      localStorage.setItem('quizHistory', JSON.stringify(updatedHistory));
      toast.success("Quiz result saved to history");
    } catch (error) {
      console.error("Error saving quiz history:", error);
      toast.error("Failed to save quiz result");
    }
  };

  const results = calculateResults();

  return (
    <Card className="w-full">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl flex justify-center items-center">
          <Trophy className="mr-2 text-yellow-500" />
          Quiz Results
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center mb-6">
          <div className="relative mb-4">
            <svg className="w-32 h-32">
              <circle
                className="text-muted stroke-current"
                strokeWidth="8"
                stroke="currentColor"
                fill="transparent"
                r="56"
                cx="64"
                cy="64"
              />
              <circle
                className="text-primary stroke-current"
                strokeWidth="8"
                strokeLinecap="round"
                stroke="currentColor"
                fill="transparent"
                r="56"
                cx="64"
                cy="64"
                strokeDasharray="352"
                strokeDashoffset={352 - (352 * results.score) / 100}
              />
            </svg>
            <span className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-3xl font-bold">
              {results.score}%
            </span>
          </div>
          
          <p className="text-lg font-medium mb-1">
            You got {results.correctAnswers} out of {results.totalQuestions} questions correct!
          </p>
          
          <p className="text-center text-muted-foreground mb-4">
            {getFeedback(results.score)}
          </p>
          
          {/* Actions */}
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <Button onClick={onRestart} className="flex items-center">
              <RotateCcw className="mr-2 h-4 w-4" />
              Try Again
            </Button>
            
            <Button 
              variant="outline" 
              onClick={onNavigateToQuizzes}
            >
              Back to Quizzes
            </Button>
            
            <Button
              variant="outline"
              onClick={saveToHistory}
            >
              <Save className="mr-2 h-4 w-4" />
              Save Result
            </Button>
          </div>
          
          {/* Social sharing */}
          <div className="mt-6 p-4 border rounded-lg bg-muted/30 w-full">
            <ShareResults 
              score={results.correctAnswers} 
              total={results.totalQuestions}
              quizTitle={quiz.title}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default QuizResults;
