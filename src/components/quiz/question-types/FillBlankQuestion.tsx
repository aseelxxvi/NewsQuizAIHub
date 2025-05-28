
import React from "react";
import { Input } from "@/components/ui/input";
import { CheckIcon, XIcon } from "lucide-react";

interface FillBlankQuestionProps {
  inputValue: string;
  correctAnswer: string;
  hasSubmitted: boolean;
  isCorrect: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const FillBlankQuestion = ({ 
  inputValue, 
  correctAnswer, 
  hasSubmitted, 
  isCorrect,
  onChange
}: FillBlankQuestionProps) => {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Input
          type="text"
          placeholder="Type your answer..."
          value={inputValue}
          onChange={onChange}
          disabled={hasSubmitted}
          className={`text-lg ${
            hasSubmitted && isCorrect
              ? "border-green-500"
              : hasSubmitted && !isCorrect
              ? "border-red-500"
              : ""
          }`}
        />
        
        {hasSubmitted && (
          <div className={`mt-4 p-4 rounded-lg ${
            isCorrect ? "bg-green-100 dark:bg-green-900/20" : "bg-red-100 dark:bg-red-900/20"
          }`}>
            <div className="flex items-start">
              {isCorrect ? (
                <CheckIcon className="h-5 w-5 text-green-600 dark:text-green-500 mr-2 mt-0.5" />
              ) : (
                <XIcon className="h-5 w-5 text-red-600 dark:text-red-500 mr-2 mt-0.5" />
              )}
              <div>
                <p className="font-medium">
                  {isCorrect ? "Correct!" : "Incorrect"}
                </p>
                <p className="text-sm mt-1">
                  {isCorrect 
                    ? "Great job!" 
                    : `The correct answer is: ${correctAnswer}`}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default FillBlankQuestion;
