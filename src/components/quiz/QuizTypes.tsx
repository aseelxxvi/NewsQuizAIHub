
import React from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Image, Check, Clock, ListOrdered, PenTool } from "lucide-react";
import { toast } from "sonner";

interface QuizTypeProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  path: string;
  badge?: string;
  badgeVariant?: "default" | "secondary" | "destructive" | "outline";
}

const QuizType = ({ title, description, icon, path, badge, badgeVariant = "default" }: QuizTypeProps) => {
  const navigate = useNavigate();
  
  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    toast(`Navigating to ${title} quizzes`);
    navigate(path);
  };

  return (
    <div onClick={handleClick} className="cursor-pointer">
      <Card className="h-full hover:shadow-md transition-shadow duration-300">
        <CardContent className="p-6">
          <div className="flex items-center mb-4">
            <div className="p-2 rounded-lg bg-primary/10 mr-3">
              {icon}
            </div>
            <div>
              <h3 className="font-semibold text-lg">{title}</h3>
              {badge && (
                <Badge variant={badgeVariant} className="mt-1">
                  {badge}
                </Badge>
              )}
            </div>
          </div>
          <p className="text-muted-foreground text-sm">{description}</p>
        </CardContent>
      </Card>
    </div>
  );
};

const QuizTypes = () => {
  const today = new Date();
  const isQuizOfTheDay = today.getDay() === 1; // Monday is quiz of the day

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <QuizType
        title="Current Affairs Quiz"
        description="Test your knowledge on the latest news and events"
        icon={<Calendar className="text-primary" />}
        path="/quizzes/current-affairs"
        badge={isQuizOfTheDay ? "Quiz of the Day" : "Updated Daily"}
        badgeVariant={isQuizOfTheDay ? "secondary" : "default"}
      />

      <QuizType
        title="Category Quizzes"
        description="Specialized quizzes on Sports, Tech, Business, Science, and more"
        icon={<ListOrdered className="text-primary" />}
        path="/quizzes/categories"
      />

      <QuizType
        title="Picture Quizzes"
        description="Identify people, places, and events from images"
        icon={<Image className="text-primary" />}
        path="/quizzes/picture"
      />

      <QuizType
        title="True or False"
        description="Quick quizzes to test your general knowledge"
        icon={<Check className="text-primary" />}
        path="/quizzes/true-false"
      />

      <QuizType
        title="Timeline Quizzes"
        description="Arrange historical events in chronological order"
        icon={<Clock className="text-primary" />}
        path="/quizzes/timeline"
      />

      <QuizType
        title="Fill in the Blanks"
        description="Complete sentences with the correct words"
        icon={<PenTool className="text-primary" />}
        path="/quizzes/fill-blanks"
      />
    </div>
  );
};

export default QuizTypes;
