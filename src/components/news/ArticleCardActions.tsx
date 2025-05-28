
import React, { useState } from "react";
import { CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BookmarkIcon, BookmarkCheck, ThumbsUp, Share2 } from "lucide-react";
import { toast } from "sonner";

interface ArticleCardActionsProps {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  readTime: string;
  likes: number;
  author: string;
  isBookmarked?: boolean;
}

const ArticleCardActions = ({
  id,
  title,
  excerpt,
  category,
  image,
  date,
  readTime,
  likes: initialLikes,
  author,
  isBookmarked: initialBookmark = false,
}: ArticleCardActionsProps) => {
  const [isBookmarked, setIsBookmarked] = useState(initialBookmark);
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);

  const handleBookmarkToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const articleData = {
      id,
      title,
      excerpt,
      category,
      image,
      date,
      readTime,
      likes,
      author: { name: author },
    };
    
    let onlineBookmarks = JSON.parse(localStorage.getItem('onlineBookmarks') || '[]');
    
    if (isBookmarked) {
      onlineBookmarks = onlineBookmarks.filter((article: any) => article.id !== id);
      localStorage.setItem('onlineBookmarks', JSON.stringify(onlineBookmarks));
      
      let offlineBookmarks = JSON.parse(localStorage.getItem('offlineBookmarks') || '[]');
      offlineBookmarks = offlineBookmarks.filter((article: any) => article.id !== id);
      localStorage.setItem('offlineBookmarks', JSON.stringify(offlineBookmarks));
      
      toast("Removed from bookmarks", {
        description: "Article removed from your bookmarks",
        duration: 3000,
      });
    } else {
      onlineBookmarks.push(articleData);
      localStorage.setItem('onlineBookmarks', JSON.stringify(onlineBookmarks));
      
      toast("Added to bookmarks", {
        description: "Article saved to your bookmarks",
        duration: 3000,
      });
    }
    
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

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const shareUrl = window.location.origin + `/article/${id}`;
    const shareText = `Check out this article: ${title}`;
    
    try {
      if (navigator.share && navigator.canShare && navigator.canShare({ title, text: excerpt, url: shareUrl })) {
        await navigator.share({
          title: title,
          text: excerpt,
          url: shareUrl,
        });
        toast.success("Article shared successfully!");
      } else {
        await navigator.clipboard.writeText(`${shareText} - ${shareUrl}`);
        toast.success("Link copied to clipboard", {
          description: "You can now share this article with your friends"
        });
      }
    } catch (error) {
      console.error("Share failed:", error);
      
      try {
        await navigator.clipboard.writeText(`${shareText} - ${shareUrl}`);
        toast.success("Link copied to clipboard", {
          description: "You can now share this article with your friends"
        });
      } catch (clipboardError) {
        console.error("Clipboard write failed:", clipboardError);
        toast.error("Couldn't share article", {
          description: "Please try copying the URL manually"
        });
      }
    }
  };

  return (
    <CardFooter className="p-4 pt-0 border-t border-border flex justify-between items-center">
      <div className="flex space-x-2">
        <Button 
          variant="ghost" 
          size="sm" 
          className="flex items-center space-x-1 px-2 hover:bg-muted"
          onClick={handleLikeToggle}
        >
          <ThumbsUp 
            size={18} 
            className={isLiked ? "fill-blue-500 text-blue-500" : "text-secondary hover:text-blue-500"}
          />
          <span>{likes}</span>
        </Button>
        
        <Button 
          variant="ghost" 
          size="sm" 
          className="px-2 hover:bg-muted"
          onClick={handleShare}
        >
          <Share2 size={18} className="text-secondary hover:text-green-500" />
        </Button>
      </div>
      
      <Button 
        variant="ghost" 
        size="sm" 
        className="px-2 hover:bg-muted"
        onClick={handleBookmarkToggle}
      >
        {isBookmarked ? (
          <BookmarkCheck size={18} className="fill-orange-500 text-orange-500" />
        ) : (
          <BookmarkIcon size={18} className="text-secondary hover:text-orange-500" />
        )}
      </Button>
    </CardFooter>
  );
};

export default ArticleCardActions;
