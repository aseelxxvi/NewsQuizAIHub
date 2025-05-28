
import React from "react";
import { Badge } from "@/components/ui/badge";
import { CardContent } from "@/components/ui/card";

interface QuizCardContentProps {
  title: string;
  description: string;
  category: string;
}

const QuizCardContent = ({ title, description, category }: QuizCardContentProps) => {
  return (
    <CardContent className="flex-grow flex flex-col p-4">
      <Badge variant="outline" className="mb-2 self-start">
        {category}
      </Badge>
      
      <h3 className="font-semibold text-lg leading-tight mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm mb-3 line-clamp-3">{description}</p>
    </CardContent>
  );
};

export default QuizCardContent;
