
import React from "react";
import { Button } from "@/components/ui/button";

interface QuizHeaderProps {
  title: string;
  category: string;
  difficulty: string;
  currentQuestionIndex: number;
  totalQuestions: number;
  article?: {
    id: string;
    title: string;
    image: string;
  };
  onReviewArticle?: (articleId: string) => void;
}

const QuizHeader = ({
  title,
  category,
  difficulty,
  currentQuestionIndex,
  totalQuestions,
  article,
  onReviewArticle
}: QuizHeaderProps) => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold mb-2">{title}</h1>
        <div className="flex justify-between items-center">
          <p className="text-muted-foreground">{category} • {difficulty}</p>
          <p className="text-sm font-medium">
            Question {currentQuestionIndex + 1} of {totalQuestions}
          </p>
        </div>
      </div>
      
      {article && (
        <div className="mt-4 p-4 bg-muted rounded-md">
          <p className="font-medium">This quiz is based on the article:</p>
          <div className="flex items-center mt-2">
            <img 
              src={article.image} 
              alt={article.title} 
              className="w-16 h-16 object-cover rounded-md mr-3"
            />
            <div>
              <p className="font-medium">{article.title}</p>
              <Button 
                variant="link" 
                className="p-0 h-auto text-sm"
                onClick={() => onReviewArticle?.(article.id)}
              >
                Review article before quiz
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default QuizHeader;
