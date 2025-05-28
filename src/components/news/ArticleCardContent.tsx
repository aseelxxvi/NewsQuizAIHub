
import React from "react";
import { CardContent } from "@/components/ui/card";

interface ArticleCardContentProps {
  date: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
}

const ArticleCardContent = ({ date, readTime, title, excerpt, author }: ArticleCardContentProps) => {
  return (
    <CardContent className="flex-grow flex flex-col p-4">
      <div className="text-sm text-muted-foreground mb-2 flex items-center justify-between">
        <span>{date}</span>
        <span>{readTime} read</span>
      </div>
      
      <h3 className="font-semibold text-lg leading-tight mb-2">{title}</h3>
      <p className="text-muted-foreground text-sm mb-3 line-clamp-3">{excerpt}</p>
      
      <div className="text-sm mt-auto">
        <span className="font-medium">By {author}</span>
      </div>
    </CardContent>
  );
};

export default ArticleCardContent;
