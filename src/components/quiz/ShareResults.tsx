
import React from "react";
import { Button } from "@/components/ui/button";
import { Share } from "lucide-react";

interface ShareResultsProps {
  score: number;
  total: number;
  quizTitle: string;
}

const ShareResults = ({ score, total, quizTitle }: ShareResultsProps) => {
  const percentage = Math.round((score / total) * 100);
  
  const shareText = `I scored ${score}/${total} (${percentage}%) on the "${quizTitle}" quiz! Can you beat my score?`;
  
  const handleShare = (platform: 'twitter' | 'facebook' | 'whatsapp' | 'copy') => {
    const url = window.location.href;
    
    switch (platform) {
      case 'twitter':
        window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(url)}`, '_blank');
        break;
      case 'facebook':
        window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(shareText)}`, '_blank');
        break;
      case 'whatsapp':
        window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + url)}`, '_blank');
        break;
      case 'copy':
        navigator.clipboard.writeText(`${shareText} ${url}`).then(() => {
          // Show toast notification
          alert('Link copied to clipboard!');
        }).catch(err => {
          console.error('Could not copy text: ', err);
        });
        break;
    }
  };
  
  return (
    <div className="flex flex-col items-center">
      <div className="mb-2">
        <h4 className="font-medium flex items-center">
          <Share className="h-4 w-4 mr-2" />
          Share your score
        </h4>
      </div>
      
      <div className="flex flex-wrap gap-2 justify-center">
        <Button 
          variant="outline" 
          size="sm" 
          className="bg-[#1da1f2] text-white hover:bg-[#1da1f2]/90"
          onClick={() => handleShare('twitter')}
        >
          Twitter
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="bg-[#1877f2] text-white hover:bg-[#1877f2]/90"
          onClick={() => handleShare('facebook')}
        >
          Facebook
        </Button>
        <Button 
          variant="outline" 
          size="sm" 
          className="bg-[#25d366] text-white hover:bg-[#25d366]/90"
          onClick={() => handleShare('whatsapp')}
        >
          WhatsApp
        </Button>
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => handleShare('copy')}
        >
          Copy Link
        </Button>
      </div>
    </div>
  );
};

export default ShareResults;
