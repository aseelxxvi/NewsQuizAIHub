
import React from "react";
import { Badge } from "@/components/ui/badge";
import { getDifficultyColor } from "./utils/quizUtils";

interface QuizDifficultyBadgeProps {
  difficulty: "Easy" | "Medium" | "Hard";
}

const QuizDifficultyBadge = ({ difficulty }: QuizDifficultyBadgeProps) => {
  const difficultyColor = getDifficultyColor(difficulty);
  
  return (
    <Badge 
      className={`absolute top-3 left-3 ${difficultyColor}`}
    >
      {difficulty}
    </Badge>
  );
};

export default QuizDifficultyBadge;
