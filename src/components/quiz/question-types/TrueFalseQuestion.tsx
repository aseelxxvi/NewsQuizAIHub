
import React from "react";
import { Button } from "@/components/ui/button";

interface TrueFalseQuestionProps {
  options: Array<{ id: string; text: string }>;
  selectedOption: string;
  correctOptionId: string;
  hasSubmitted: boolean;
  onChange?: (value: string) => void;
}

const TrueFalseQuestion = ({ 
  options, 
  selectedOption, 
  correctOptionId, 
  hasSubmitted, 
  onChange 
}: TrueFalseQuestionProps) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      {options.map((option) => {
        const isSelected = selectedOption === option.id;
        const isCorrectOption = option.id === correctOptionId;
        
        let buttonVariant: "outline" | "default" = isSelected ? "default" : "outline";
        
        if (hasSubmitted) {
          if (isCorrectOption) {
            buttonVariant = "default";
          }
        }
        
        return (
          <Button
            key={option.id}
            variant={buttonVariant}
            size="lg"
            className={`h-24 ${
              hasSubmitted && isCorrectOption
                ? "bg-green-500 hover:bg-green-600 border-green-500"
                : hasSubmitted && isSelected && !isCorrectOption
                ? "bg-red-500 hover:bg-red-600 border-red-500"
                : ""
            }`}
            onClick={() => onChange && onChange(option.id)}
            disabled={hasSubmitted}
          >
            {option.text}
          </Button>
        );
      })}
    </div>
  );
};

export default TrueFalseQuestion;
