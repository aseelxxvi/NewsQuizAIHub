
import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Quiz } from "@/services/mockData";

interface FeaturedQuizProps {
  quiz: Quiz;
}

const FeaturedQuiz = ({ quiz }: FeaturedQuizProps) => {
  const navigate = useNavigate();
  
  return (
    <section className="mb-12">
      <h2 className="text-2xl font-bold mb-6 flex items-center">
        <span className="mr-2">Quiz of the Day</span>
        <span className="bg-accent text-white text-xs px-2 py-1 rounded-full uppercase">New</span>
      </h2>
      
      <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-xl p-6">
        <div className="flex flex-col lg:flex-row gap-6 items-center">
          <div className="w-full lg:w-1/3">
            <img 
              src={quiz.image} 
              alt={quiz.title} 
              className="w-full h-64 object-cover rounded-lg shadow-md"
            />
          </div>
          <div className="w-full lg:w-2/3">
            <h3 className="text-2xl font-bold mb-2">{quiz.title}</h3>
            <p className="text-lg mb-4">{quiz.description}</p>
            <div className="flex flex-wrap gap-4 mb-6">
              <div className="bg-background/80 px-4 py-2 rounded-full text-sm">
                {quiz.questionCount} questions
              </div>
              <div className="bg-background/80 px-4 py-2 rounded-full text-sm">
                {quiz.timeEstimate}
              </div>
              <div className="bg-background/80 px-4 py-2 rounded-full text-sm">
                {quiz.difficulty}
              </div>
            </div>
            <Button onClick={() => navigate(`/quiz/${quiz.id}`)}>
              Start Quiz
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturedQuiz;
