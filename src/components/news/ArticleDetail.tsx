import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BookmarkIcon, BookmarkCheck, ThumbsUp, MessageSquare, Share2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import CommentSection from "./CommentSection";
import RelatedArticles from "./RelatedArticles";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface ArticleDetailProps {
  id: string;
  title: string;
  content: string;
  category: string;
  image: string;
  date: string;
  author: {
    name: string;
    avatar: string;
  };
  readTime: string;
  likes: number;
  isBookmarked?: boolean;
  comments: Array<{
    id: string;
    user: {
      name: string;
      avatar: string;
    };
    text: string;
    date: string;
  }>;
  relatedArticles: Array<{
    id: string;
    title: string;
    excerpt: string;
    image: string;
    category: string;
  }>;
  hasQuiz?: boolean;
}

const ArticleDetail = ({
  id,
  title,
  content,
  category,
  image,
  date,
  author,
  readTime,
  likes: initialLikes,
  isBookmarked: initialBookmark = false,
  comments,
  relatedArticles,
  hasQuiz = false,
}: ArticleDetailProps) => {
  const navigate = useNavigate();
  const [isBookmarked, setIsBookmarked] = useState(initialBookmark);
  const [likes, setLikes] = useState(initialLikes);
  const [isLiked, setIsLiked] = useState(false);
  const [showComments, setShowComments] = useState(false);
  
  useEffect(() => {
    const checkBookmarkStatus = () => {
      const onlineBookmarks = JSON.parse(localStorage.getItem('onlineBookmarks') || '[]');
      const isAlreadyBookmarked = onlineBookmarks.some((bookmark: any) => bookmark.id === id);
      setIsBookmarked(isAlreadyBookmarked);
    };
    
    checkBookmarkStatus();
  }, [id]);

  const handleBookmarkToggle = () => {
    const articleData = {
      id,
      title,
      excerpt: content.split('\n\n')[0],
      category,
      image,
      date,
      readTime,
      likes,
      author,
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

  const handleLikeToggle = () => {
    if (isLiked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareText = `Check out this article: ${title}`;
    
    try {
      if (navigator.share && navigator.canShare && navigator.canShare({ title, text: shareText, url: shareUrl })) {
        await navigator.share({
          title: title,
          text: shareText,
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
      
      // Fallback: try to copy to clipboard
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

  const goBack = () => {
    navigate(-1);
  };

  const paragraphs = content.split('\n\n');

  return (
    <article className="max-w-4xl mx-auto">
      <Button 
        variant="ghost" 
        size="sm" 
        className="mb-4 flex items-center hover:bg-muted"
        onClick={goBack}
      >
        <ArrowLeft size={16} className="mr-2 text-primary" /> Back
      </Button>
      
      <div className="mb-6">
        <Badge variant="secondary" className="mb-4">
          {category}
        </Badge>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">{title}</h1>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Avatar>
              <AvatarImage src={author.avatar} alt={author.name} />
              <AvatarFallback>{author.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-medium">{author.name}</p>
              <p className="text-sm text-muted-foreground">{date} · {readTime} read</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-1">
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleLikeToggle}
              className="flex items-center space-x-1 hover:bg-muted"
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
              onClick={() => setShowComments(!showComments)}
              className="flex items-center space-x-1 hover:bg-muted"
            >
              <MessageSquare size={18} className="text-secondary hover:text-blue-500" />
              <span>{comments.length}</span>
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleShare}
              className="hover:bg-muted"
            >
              <Share2 size={18} className="text-secondary hover:text-green-500" />
            </Button>
            
            <Button 
              variant="ghost" 
              size="sm"
              onClick={handleBookmarkToggle}
              className="hover:bg-muted"
            >
              {isBookmarked ? (
                <BookmarkCheck size={18} className="fill-orange-500 text-orange-500" />
              ) : (
                <BookmarkIcon size={18} className="text-secondary hover:text-orange-500" />
              )}
            </Button>
          </div>
        </div>
      </div>
      
      <div className="mb-8">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-auto rounded-lg"
        />
      </div>
      
      <div className="prose dark:prose-invert max-w-none mb-6">
        {paragraphs.map((paragraph, index) => (
          <p key={index} className="mb-4 leading-relaxed text-foreground">
            {paragraph}
          </p>
        ))}
      </div>

      {hasQuiz && (
        <div className="bg-accent/10 border border-accent rounded-lg p-6 mb-10">
          <h3 className="font-bold text-xl mb-2">Test Your Knowledge</h3>
          <p className="mb-4">How well did you understand this article? Take our interactive quiz to find out!</p>
          <Link to={`/quiz/article/${id}`}>
            <Button>Take the Quiz</Button>
          </Link>
        </div>
      )}
      
      <Separator className="my-8" />
      
      {showComments && (
        <>
          <CommentSection comments={comments} articleId={id} />
          <Separator className="my-8" />
        </>
      )}

      <RelatedArticles articles={relatedArticles} />
    </article>
  );
};

export default ArticleDetail;
