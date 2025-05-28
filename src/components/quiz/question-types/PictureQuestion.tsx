
import React from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { CheckIcon, XIcon } from "lucide-react";

interface PictureQuestionProps {
  options: Array<{ id: string; text: string; image?: string }>;
  selectedOption: string;
  correctOptionId: string;
  hasSubmitted: boolean;
  questionImage?: string;
  onChange?: (value: string) => void;
}

const PictureQuestion = ({ 
  options, 
  selectedOption, 
  correctOptionId, 
  hasSubmitted, 
  questionImage,
  onChange 
}: PictureQuestionProps) => {
  // Fallback images for famous landmarks if not provided
  const getFallbackImage = (optionText: string): string => {
    const landmarks: { [key: string]: string } = {
      'eiffel tower': 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=400&h=300&fit=crop&q=80',
      'statue of liberty': 'https://images.unsplash.com/photo-1485738422979-f5c462d49f74?w=400&h=300&fit=crop&q=80',
      'big ben': 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&h=300&fit=crop&q=80',
      'taj mahal': 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=400&h=300&fit=crop&q=80',
      'great wall of china': 'https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=400&h=300&fit=crop&q=80',
      'colosseum': 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=400&h=300&fit=crop&q=80',
      'machu picchu': 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&h=300&fit=crop&q=80',
      'christ the redeemer': 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&h=300&fit=crop&q=80',
      'sydney opera house': 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&q=80',
      'golden gate bridge': 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=400&h=300&fit=crop&q=80'
    };
    
    const normalizedText = optionText.toLowerCase();
    return landmarks[normalizedText] || `https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&q=80&text=${encodeURIComponent(optionText)}`;
  };

  return (
    <div className="space-y-6">
      {questionImage && (
        <div className="mb-6">
          <img 
            src={questionImage} 
            alt="Quiz question" 
            className="w-full rounded-lg object-cover max-h-64 mx-auto"
            onError={(e) => {
              // Fallback for main question image
              const target = e.target as HTMLImageElement;
              target.src = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&h=400&fit=crop&q=80';
            }}
          />
        </div>
      )}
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
                  <div className="flex items-center">
                    {(option.image || option.text) && (
                      <img 
                        src={option.image || getFallbackImage(option.text)} 
                        alt={option.text} 
                        className="w-16 h-16 object-cover rounded-md mr-3 border border-gray-200"
                        onError={(e) => {
                          // Fallback image if the original fails to load
                          const target = e.target as HTMLImageElement;
                          if (target.src !== getFallbackImage(option.text)) {
                            target.src = getFallbackImage(option.text);
                          }
                        }}
                      />
                    )}
                    <span className="font-medium">{option.text}</span>
                  </div>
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
    </div>
  );
};

export default PictureQuestion;
