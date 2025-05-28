import React, { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";

interface QuizTimerProps {
  duration: number; // in seconds
  onTimeUp: () => void;
  isActive: boolean;
}

const QuizTimer = ({ duration, onTimeUp, isActive }: QuizTimerProps) => {
  const [timeLeft, setTimeLeft] = useState(duration);
  
  useEffect(() => {
    let timer: ReturnType<typeof setInterval>;
    
    if (isActive && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            onTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => {
      if (timer) clearInterval(timer);
    };
  }, [timeLeft, isActive, onTimeUp]);

  useEffect(() => {
    setTimeLeft(duration);
  }, [duration]);
  
  const progressPercentage = (timeLeft / duration) * 100;
  
  const getColorClass = () => {
    if (progressPercentage > 60) return "bg-green-500";
    if (progressPercentage > 30) return "bg-yellow-500";
    return "bg-red-500";
  };
  
  const formatTime = () => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="w-full mb-4">
      <div className="flex justify-between items-center mb-1">
        <span className="text-sm font-medium">Time Remaining</span>
        <span className={`text-sm font-medium ${timeLeft < 10 ? 'text-red-500 animate-pulse' : ''}`}>
          {formatTime()}
        </span>
      </div>
      <Progress 
        value={progressPercentage} 
        className={`h-2 ${getColorClass()}`}
      />
    </div>
  );
};

export default QuizTimer;
