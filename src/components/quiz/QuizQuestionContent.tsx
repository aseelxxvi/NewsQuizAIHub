
import React from "react";
import MultipleChoiceQuestion from "./question-types/MultipleChoiceQuestion";
import TrueFalseQuestion from "./question-types/TrueFalseQuestion";
import PictureQuestion from "./question-types/PictureQuestion";
import FillBlankQuestion from "./question-types/FillBlankQuestion";
import { Question } from "./QuizQuestion";
import { checkAnswerCorrectness } from "./question-explanation/quizUtils";

interface QuizQuestionContentProps {
  question: Question;
  selectedOption: string | string[] | null;
  hasSubmitted: boolean;
  inputValue: string;
  setSelectedOption: (value: string | string[]) => void;
  setInputValue: (value: string) => void;
}

const QuizQuestionContent = ({ 
  question, 
  selectedOption, 
  hasSubmitted, 
  inputValue, 
  setSelectedOption, 
  setInputValue 
}: QuizQuestionContentProps) => {
  const isCorrect = checkAnswerCorrectness(selectedOption, question, inputValue);

  switch (question.type) {
    case "multiple-choice":
      return (
        <MultipleChoiceQuestion 
          options={question.options}
          selectedOption={selectedOption as string}
          correctOptionId={question.correctOptionId as string}
          hasSubmitted={hasSubmitted}
          onChange={!hasSubmitted ? setSelectedOption as (value: string) => void : undefined}
        />
      );
      
    case "true-false":
      return (
        <TrueFalseQuestion 
          options={question.options}
          selectedOption={selectedOption as string}
          correctOptionId={question.correctOptionId as string}
          hasSubmitted={hasSubmitted}
          onChange={!hasSubmitted ? setSelectedOption as (value: string) => void : undefined}
        />
      );
      
    case "picture":
      return (
        <PictureQuestion 
          options={question.options}
          selectedOption={selectedOption as string}
          correctOptionId={question.correctOptionId as string}
          hasSubmitted={hasSubmitted}
          onChange={!hasSubmitted ? setSelectedOption as (value: string) => void : undefined}
          questionImage={question.image}
        />
      );
      
    case "fill-blank":
      return (
        <FillBlankQuestion 
          inputValue={inputValue}
          correctAnswer={question.correctOptionId as string}
          hasSubmitted={hasSubmitted}
          isCorrect={isCorrect}
          onChange={(e) => setInputValue(e.target.value)}
        />
      );
      
    case "timeline":
      return (
        <MultipleChoiceQuestion 
          options={question.options}
          selectedOption={selectedOption as string}
          correctOptionId={question.correctOptionId as string}
          hasSubmitted={hasSubmitted}
          onChange={!hasSubmitted ? setSelectedOption as (value: string) => void : undefined}
        />
      );
      
    default:
      return (
        <div className="p-4 border border-yellow-300 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <p className="text-center">This question type will be available soon.</p>
          
          {question.options && question.options.length > 0 && (
            <div className="mt-4">
              <MultipleChoiceQuestion 
                options={question.options}
                selectedOption={selectedOption as string}
                correctOptionId={question.correctOptionId as string}
                hasSubmitted={hasSubmitted}
                onChange={!hasSubmitted ? setSelectedOption as (value: string) => void : undefined}
              />
            </div>
          )}
        </div>
      );
  }
};

export default QuizQuestionContent;
