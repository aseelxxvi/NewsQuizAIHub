
import { Option, Question } from "../QuizQuestion";

export const checkAnswerCorrectness = (
  selectedOption: string | string[] | null,
  question: Question,
  inputValue: string
): boolean => {
  if (!selectedOption && question.type !== "fill-blank") return false;
  
  if (Array.isArray(selectedOption) && Array.isArray(question.correctOptionId)) {
    // For multiple answer questions
    return (
      selectedOption.length === question.correctOptionId.length &&
      selectedOption.every(opt => question.correctOptionId.includes(opt))
    );
  }
  
  if (question.type === "fill-blank") {
    // Case insensitive comparison for fill in the blank
    const userAnswer = inputValue.toLowerCase();
    const correctAnswer = typeof question.correctOptionId === 'string' 
      ? question.correctOptionId.toLowerCase()
      : '';
    return userAnswer === correctAnswer;
  }
  
  // For single answer questions
  return selectedOption === question.correctOptionId;
};

export const getCorrectAnswerText = (question: Question): string => {
  if (question.type === "fill-blank") {
    return question.correctOptionId as string;
  }
  
  if (Array.isArray(question.correctOptionId)) {
    const correctOptions = question.options.filter(opt => 
      (question.correctOptionId as string[]).includes(opt.id)
    );
    return correctOptions.map(opt => opt.text).join(", ");
  } else {
    const correctOption = question.options.find(opt => 
      opt.id === question.correctOptionId
    );
    return correctOption ? correctOption.text : "";
  }
};

export const getUserAnswerText = (
  selectedOption: string | string[] | null,
  question: Question,
  inputValue: string
): string => {
  if (question.type === "fill-blank") {
    return inputValue;
  }
  
  if (Array.isArray(selectedOption)) {
    const selectedOptions = question.options.filter(opt => 
      selectedOption.includes(opt.id)
    );
    return selectedOptions.map(opt => opt.text).join(", ");
  } else if (selectedOption) {
    const selectedOpt = question.options.find(opt => opt.id === selectedOption);
    return selectedOpt ? selectedOpt.text : "";
  }
  
  return "No answer selected";
};
