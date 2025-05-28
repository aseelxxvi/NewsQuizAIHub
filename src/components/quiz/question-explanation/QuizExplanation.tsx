
import React from "react";

interface QuizExplanationProps {
  isCorrect: boolean;
  correctAnswer: string;
  explanation?: string;
  userAnswer?: string;
}

const QuizExplanation = ({ isCorrect, correctAnswer, explanation, userAnswer }: QuizExplanationProps) => {
  if (isCorrect) {
    return (
      <div className="mt-6 p-4 bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-800 rounded-lg">
        <h4 className="font-semibold mb-1 text-green-700 dark:text-green-400">Correct!</h4>
        {explanation && (
          <div className="text-sm text-green-600 dark:text-green-300 mt-2">
            <span className="font-medium">Why this is correct:</span> {explanation}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="mt-6 p-4 bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-800 rounded-lg">
      <h4 className="font-semibold mb-2 text-red-700 dark:text-red-400">Incorrect</h4>
      <div className="space-y-2 text-red-600 dark:text-red-300">
        {userAnswer && (
          <p><span className="font-medium">Your Answer:</span> {userAnswer}</p>
        )}
        <p><span className="font-medium">Correct Answer:</span> {correctAnswer}</p>
        {explanation && (
          <div className="mt-3 p-3 bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded">
            <p className="text-blue-700 dark:text-blue-300">
              <span className="font-medium">Explanation:</span> {explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuizExplanation;
