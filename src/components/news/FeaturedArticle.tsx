
import React, { useState } from "react";
import { Link } from "react-router-dom";
import { BookmarkIcon, BookmarkCheck, ThumbsUp, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getCategoryFallbackImage } from "@/utils/imageUtils";

interface FeaturedArticleProps {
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

const FeaturedArticle = ({
  id,
  title,
  excerpt,
  category,
  image,
  date,
  author,
  readTime,
  likes: initialLikes,
  isBookmarked: initialBookmark = false,
}: FeaturedArticleProps) => {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmark);
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [imageError, setImageError] = useState(false);

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
  };

  const handleLikeToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleShare = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    if (navigator.share) {
      navigator.share({
        title: title,
        text: excerpt,
        url: `${window.location.origin}/article/${id}`,
      })
      .catch((error) => console.log('Error sharing', error));
    } else {
      const shareUrl = `https://wa.me/?text=${encodeURIComponent(title + ' - ' + window.location.origin + '/article/' + id)}`;
      window.open(shareUrl, '_blank');
    }
  };

  return (
    <div className="relative overflow-hidden rounded-lg shadow-lg group">
      <Link to={`/article/${id}`}>
        <div className="relative h-[400px] lg:h-[500px]">
          <img 
            src={imageError ? getCategoryFallbackImage(category, title) : image} 
            alt={title} 
            className="w-full h-full object-cover"
            onError={() => setImageError(true)}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
          
          <div className="absolute inset-0 p-6 flex flex-col justify-end">
            <Badge 
              variant="secondary" 
              className="self-start mb-4 bg-secondary/90 hover:bg-secondary"
            >
              {category}
            </Badge>
            
            <h2 className="text-white text-xl md:text-2xl lg:text-3xl font-bold mb-2 shadow-text">
              {title}
            </h2>
            
            <p className="text-white/90 mb-4 line-clamp-3 text-sm md:text-base shadow-text">
              {excerpt}
            </p>
            
            <div className="flex items-center justify-between text-white">
              <div className="flex items-center space-x-4">
                <div>
                  <p className="font-medium">{author}</p>
                  <p className="text-sm text-white/70">{date} · {readTime} read</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-1">
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-white hover:text-white hover:bg-white/20 p-2"
                  onClick={handleLikeToggle}
                >
                  <ThumbsUp 
                    size={18} 
                    className={isLiked ? "fill-accent text-accent" : ""}
                  />
                  <span className="ml-1">{likes}</span>
                </Button>
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-white hover:text-white hover:bg-white/20 p-2"
                  onClick={handleShare}
                >
                  <Share2 size={18} />
                </Button>
                
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="text-white hover:text-white hover:bg-white/20 p-2"
                  onClick={handleBookmarkToggle}
                >
                  {isBookmarked ? (
                    <BookmarkCheck size={18} className="fill-primary text-primary" />
                  ) : (
                    <BookmarkIcon size={18} />
                  )}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
};

export default FeaturedArticle;
