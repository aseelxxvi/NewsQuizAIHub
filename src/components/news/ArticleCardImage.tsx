
import React, { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { getCategoryFallbackImage } from "@/utils/imageUtils";

interface ArticleCardImageProps {
  image: string;
  title: string;
  category: string;
}

const ArticleCardImage = ({ image, title, category }: ArticleCardImageProps) => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="relative h-48 overflow-hidden">
      <img 
        src={imageError ? getCategoryFallbackImage(category, title) : image} 
        alt={title} 
        className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
        onError={() => setImageError(true)}
      />
      <Badge 
        variant="secondary" 
        className="absolute top-3 left-3 bg-secondary/90 hover:bg-secondary"
      >
        {category}
      </Badge>
    </div>
  );
};

export default ArticleCardImage;
