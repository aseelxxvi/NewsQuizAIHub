
import React from "react";
import { Link } from "react-router-dom";
import { Card } from "@/components/ui/card";
import ArticleCardImage from "./ArticleCardImage";
import ArticleCardContent from "./ArticleCardContent";
import ArticleCardActions from "./ArticleCardActions";

interface ArticleCardProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  author: string;
  readTime: string;
  likes: number;
  isBookmarked?: boolean;
}

const ArticleCard = ({
  id,
  title,
  excerpt,
  category,
  image,
  date,
  author,
  readTime,
  likes,
  isBookmarked = false,
}: ArticleCardProps) => {
  return (
    <Card className="overflow-hidden h-full hover:shadow-md transition-shadow duration-300 flex flex-col">
      <Link to={`/article/${id}`} className="flex-grow flex flex-col">
        <ArticleCardImage 
          image={image}
          title={title}
          category={category}
        />
        
        <ArticleCardContent
          date={date}
          readTime={readTime}
          title={title}
          excerpt={excerpt}
          author={author}
        />
      </Link>
      
      <ArticleCardActions
        id={id}
        title={title}
        excerpt={excerpt}
        category={category}
        image={image}
        date={date}
        readTime={readTime}
        likes={likes}
        author={author}
        isBookmarked={isBookmarked}
      />
    </Card>
  );
};

export default ArticleCard;
