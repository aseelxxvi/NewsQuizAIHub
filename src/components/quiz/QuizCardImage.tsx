
import React, { useState } from "react";
import QuizDifficultyBadge from "./QuizDifficultyBadge";
import { getQuizSpecificImage } from "@/utils/imageUtils";

interface QuizCardImageProps {
  image: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category?: string;
  questions?: any[];
}

const QuizCardImage = ({ image, title, difficulty, category = "General", questions }: QuizCardImageProps) => {
  const [imageError, setImageError] = useState(false);
  
  // Generate unique content-specific fallback image based on title and content
  const contentSpecificImage = getQuizSpecificImage(title, category, questions);

  return (
    <div className="relative h-48 overflow-hidden">
      <img 
        src={imageError ? contentSpecificImage : image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        loading="lazy"
        onError={() => setImageError(true)}
      />
      <QuizDifficultyBadge difficulty={difficulty} />
    </div>
  );
};

export default QuizCardImage;
