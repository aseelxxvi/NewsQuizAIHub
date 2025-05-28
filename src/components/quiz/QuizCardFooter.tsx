
import React from "react";
import { CardFooter } from "@/components/ui/card";

interface QuizCardFooterProps {
  questionCount: number;
  timeEstimate: string;
}

const QuizCardFooter = ({ questionCount, timeEstimate }: QuizCardFooterProps) => {
  return (
    <CardFooter className="p-4 pt-0 flex justify-between text-sm text-muted-foreground border-t border-border">
      <span>{questionCount} questions</span>
      <span>{timeEstimate}</span>
    </CardFooter>
  );
};

export default QuizCardFooter;
