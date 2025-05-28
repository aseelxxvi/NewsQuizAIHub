
import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import QuizTimer from "./QuizTimer";
import DidYouKnow from "./DidYouKnow";
import QuizQuestionContent from "./QuizQuestionContent";
import { checkAnswerCorrectness } from "./question-explanation/quizUtils";

export interface Option {
  id: string;
  text: string;
  image?: string;
}

export interface Question {
  id: string;
  text: string;
  type: "multiple-choice" | "true-false" | "picture" | "fill-blank" | "timeline";
  options: Option[];
  correctOptionId: string | string[];
  explanation?: string;
  image?: string;
  timeLimit?: number;
  funFact?: string;
}

interface QuizQuestionProps {
  question: Question;
  onAnswer: (questionId: string, selectedOptionId: string | string[], isCorrect: boolean) => void;
  onNext: () => void;
  isLast: boolean;
  showTimer?: boolean;
}

const QuizQuestion = ({ question, onAnswer, onNext, isLast, showTimer = true }: QuizQuestionProps) => {
  const [selectedOption, setSelectedOption] = useState<string | string[] | null>(
    Array.isArray(question.correctOptionId) ? [] : null
  );
  const [hasSubmitted, setHasSubmitted] = useState(false);
  const [showFunFact, setShowFunFact] = useState(false);
  const [inputValue, setInputValue] = useState(""); 
  
  const isCorrect = checkAnswerCorrectness(selectedOption, question, inputValue);
  
  const handleSubmit = () => {
    if (!selectedOption && question.type !== "fill-blank") return;
    if (question.type === "fill-blank" && !inputValue) return;
    
    setHasSubmitted(true);
    
    if (question.type === "fill-blank") {
      onAnswer(question.id, inputValue, isCorrect);
    } else {
      onAnswer(question.id, selectedOption!, isCorrect);
    }
    
    // Show fun fact if available
    if (question.funFact) {
      setTimeout(() => {
        setShowFunFact(true);
      }, 1000);
    }
  };
  
  const handleNextQuestion = () => {
    setSelectedOption(Array.isArray(question.correctOptionId) ? [] : null);
    setInputValue("");
    setHasSubmitted(false);
    setShowFunFact(false);
    onNext();
  };
  
  // Handle time up
  const handleTimeUp = () => {
    if (!hasSubmitted) {
      setHasSubmitted(true);
      onAnswer(question.id, selectedOption || '', false);
    }
  };
  
  // Reset when question changes
  useEffect(() => {
    setSelectedOption(Array.isArray(question.correctOptionId) ? [] : null);
    setInputValue("");
    setHasSubmitted(false);
    setShowFunFact(false);
  }, [question.id, question.correctOptionId]);
  
  return (
    <Card className="w-full max-w-3xl mx-auto">
      <CardHeader>
        <CardTitle className="text-xl">{question.text}</CardTitle>
        {showTimer && question.timeLimit && !hasSubmitted && (
          <QuizTimer 
            duration={question.timeLimit} 
            onTimeUp={handleTimeUp} 
            isActive={!hasSubmitted} 
          />
        )}
      </CardHeader>
      <CardContent>
        <QuizQuestionContent 
          question={question}
          selectedOption={selectedOption}
          hasSubmitted={hasSubmitted}
          inputValue={inputValue}
          setSelectedOption={setSelectedOption}
          setInputValue={setInputValue}
        />
        
        <div className="mt-6 flex justify-end">
          {!hasSubmitted ? (
            <Button
              onClick={handleSubmit}
              disabled={
                (question.type === "fill-blank" ? !inputValue : !selectedOption) || 
                (Array.isArray(selectedOption) && selectedOption.length === 0)
              }
            >
              Submit Answer
            </Button>
          ) : (
            <Button
              onClick={handleNextQuestion}
            >
              {isLast ? "See Results" : "Next Question"}
            </Button>
          )}
        </div>
        
        {showFunFact && question.funFact && (
          <DidYouKnow 
            fact={question.funFact} 
            onClose={() => setShowFunFact(false)} 
          />
        )}
      </CardContent>
    </Card>
  );
};

export default QuizQuestion;
