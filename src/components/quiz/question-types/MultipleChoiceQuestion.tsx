
import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckIcon, XIcon } from "lucide-react";

interface MultipleChoiceQuestionProps {
  options: Array<{ id: string; text: string; image?: string }>;
  selectedOption: string;
  correctOptionId: string;
  hasSubmitted: boolean;
  onChange?: (value: string) => void;
}

const MultipleChoiceQuestion = ({ 
  options, 
  selectedOption, 
  correctOptionId, 
  hasSubmitted, 
  onChange 
}: MultipleChoiceQuestionProps) => {
  return (
    <RadioGroup
      value={selectedOption || ""}
      onValueChange={onChange}
      className="space-y-3"
      disabled={hasSubmitted}
    >
      {options.map((option) => {
        const isSelected = selectedOption === option.id;
        const isCorrectOption = option.id === correctOptionId;
        
        let optionClass = "border p-4 rounded-lg";
        
        if (hasSubmitted) {
          if (isCorrectOption) {
            optionClass += " bg-green-100 dark:bg-green-900/20 border-green-500";
          } else if (isSelected && !isCorrectOption) {
            optionClass += " bg-red-100 dark:bg-red-900/20 border-red-500";
          }
        } else if (isSelected) {
          optionClass += " border-primary";
        }
        
        return (
          <div key={option.id} className={optionClass}>
            <div className="flex items-center space-x-3">
              <RadioGroupItem id={option.id} value={option.id} disabled={hasSubmitted} />
              <Label 
                htmlFor={option.id} 
                className="w-full cursor-pointer flex justify-between items-center"
              >
                <span>{option.text}</span>
                {hasSubmitted && isCorrectOption && (
                  <span className="flex items-center text-green-600 dark:text-green-500">
                    <CheckIcon size={18} className="mr-1" />
                    Correct
                  </span>
                )}
                {hasSubmitted && isSelected && !isCorrectOption && (
                  <span className="flex items-center text-red-600 dark:text-red-500">
                    <XIcon size={18} className="mr-1" />
                    Incorrect
                  </span>
                )}
              </Label>
            </div>
          </div>
        );
      })}
    </RadioGroup>
  );
};

export default MultipleChoiceQuestion;
