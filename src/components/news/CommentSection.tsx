
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";

interface Comment {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  text: string;
  date: string;
}

interface CommentSectionProps {
  comments: Comment[];
  articleId: string;
}

const CommentSection = ({ comments: initialComments, articleId }: CommentSectionProps) => {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState("");
  const [isLoggedIn] = useState(false); // In real app, this would come from auth context
  
  const handleSubmitComment = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newComment.trim()) return;
    
    if (!isLoggedIn) {
      toast("Please login", {
        description: "You need to be logged in to post a comment",
      });
      return;
    }
    
    // In a real app, this would send the comment to your backend
    const comment: Comment = {
      id: Date.now().toString(),
      user: {
        name: "Current User", // Would come from auth context
        avatar: "", // Would come from auth context
      },
      text: newComment,
      date: new Date().toLocaleDateString(),
    };
    
    setComments([...comments, comment]);
    setNewComment("");
    
    toast("Comment posted", {
      description: "Your comment has been added to the discussion",
    });
  };
  
  return (
    <div className="mb-8">
      <h3 className="font-bold text-xl mb-6">Comments ({comments.length})</h3>
      
      <form onSubmit={handleSubmitComment} className="mb-8">
        <Textarea
          placeholder={isLoggedIn ? "Add your comment..." : "Login to comment"}
          value={newComment}
          onChange={(e) => setNewComment(e.target.value)}
          className="mb-2"
          disabled={!isLoggedIn}
        />
        <div className="flex justify-end">
          <Button type="submit" disabled={!isLoggedIn || !newComment.trim()}>
            Post Comment
          </Button>
        </div>
      </form>
      
      <div className="space-y-6">
        {comments.length === 0 ? (
          <p className="text-center text-muted-foreground py-6">
            Be the first to comment on this article
          </p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex space-x-4">
              <Avatar>
                <AvatarImage src={comment.user.avatar} alt={comment.user.name} />
                <AvatarFallback>{comment.user.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex justify-between">
                  <h4 className="font-medium">{comment.user.name}</h4>
                  <span className="text-sm text-muted-foreground">{comment.date}</span>
                </div>
                <p className="mt-1">{comment.text}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CommentSection;
