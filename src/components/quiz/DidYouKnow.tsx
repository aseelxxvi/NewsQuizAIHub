
import React, { useState } from "react";
import { LightbulbIcon, X } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface DidYouKnowProps {
  fact: string;
  onClose: () => void;
}

const DidYouKnow = ({ fact, onClose }: DidYouKnowProps) => {
  const [isVisible, setIsVisible] = useState(true);
  
  const handleClose = () => {
    setIsVisible(false);
    setTimeout(() => {
      onClose();
    }, 300); // Allow animation to complete
  };
  
  if (!isVisible) {
    return null;
  }
  
  return (
    <div className={`fixed inset-0 flex items-center justify-center z-50 bg-black/50 backdrop-blur-sm transition-opacity ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
      <Card className="w-full max-w-md mx-4 animate-fade-in">
        <CardContent className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="flex items-center">
              <LightbulbIcon className="h-6 w-6 text-yellow-500 mr-2" />
              <h3 className="font-semibold text-lg">Did You Know?</h3>
            </div>
            <Button variant="ghost" size="sm" onClick={handleClose} className="h-8 w-8 p-0">
              <X className="h-4 w-4" />
            </Button>
          </div>
          <p className="text-muted-foreground mb-4">{fact}</p>
          <div className="flex justify-end">
            <Button variant="outline" size="sm" onClick={handleClose}>
              Continue
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DidYouKnow;
