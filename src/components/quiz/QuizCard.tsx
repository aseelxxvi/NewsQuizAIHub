
import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import QuizCardImage from "./QuizCardImage";
import QuizCardContent from "./QuizCardContent";
import QuizCardFooter from "./QuizCardFooter";

interface QuizCardProps {
  id: string;
  title: string;
  description: string;
  category: string;
  image: string;
  questionCount: number;
  timeEstimate: string;
  difficulty: "Easy" | "Medium" | "Hard";
}

const QuizCard = ({
  id,
  title,
  description,
  category,
  image,
  questionCount,
  timeEstimate,
  difficulty,
}: QuizCardProps) => {
  return (
    <Link to={`/quiz/${id}`}>
      <Card className="overflow-hidden h-full hover:shadow-md transition-shadow duration-300 flex flex-col">
        <QuizCardImage 
          image={image}
          title={title}
          difficulty={difficulty}
        />
        
        <QuizCardContent
          title={title}
          description={description}
          category={category}
        />
        
        <QuizCardFooter
          questionCount={questionCount}
          timeEstimate={timeEstimate}
        />
      </Card>
    </Link>
  );
};

export default QuizCard;
