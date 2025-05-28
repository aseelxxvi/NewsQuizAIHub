
import React from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import QuizCard from "@/components/quiz/QuizCard";
import { Quiz } from "@/services/mockData";

interface QuizListProps {
  activeTab: string;
  setActiveTab: (value: string) => void;
  filteredQuizzes: Quiz[];
  topicQuizzes: Quiz[];
  articleQuizzes: Quiz[];
  clearFilters: () => void;
}

const QuizList = ({ 
  activeTab, 
  setActiveTab, 
  filteredQuizzes, 
  topicQuizzes, 
  articleQuizzes,
  clearFilters 
}: QuizListProps) => {
  const NoQuizMessage = ({ message }: { message: string }) => (
    <div className="text-center py-12 bg-muted/30 rounded-lg">
      <p className="text-muted-foreground">{message}</p>
      <Button 
        variant="link" 
        onClick={clearFilters}
      >
        Clear filters
      </Button>
    </div>
  );

  const QuizGrid = ({ quizzes }: { quizzes: Quiz[] }) => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {quizzes.map((quiz) => (
        <QuizCard
          key={quiz.id}
          id={quiz.id}
          title={quiz.title}
          description={quiz.description}
          category={quiz.category}
          image={quiz.image}
          questionCount={quiz.questionCount}
          timeEstimate={quiz.timeEstimate}
          difficulty={quiz.difficulty as "Easy" | "Medium" | "Hard"}
        />
      ))}
    </div>
  );

  return (
    <section className="mb-12">
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="mb-6">
          <TabsTrigger value="all">All Quizzes</TabsTrigger>
          <TabsTrigger value="topic">Topic Quizzes</TabsTrigger>
          <TabsTrigger value="article">Article Quizzes</TabsTrigger>
        </TabsList>
        
        <TabsContent value="all" className="pt-2">
          {filteredQuizzes.length === 0 ? (
            <NoQuizMessage message="No quizzes match your search criteria." />
          ) : (
            <QuizGrid quizzes={filteredQuizzes} />
          )}
        </TabsContent>
        
        <TabsContent value="topic" className="pt-2">
          {topicQuizzes.length === 0 ? (
            <NoQuizMessage message="No topic quizzes match your search criteria." />
          ) : (
            <QuizGrid quizzes={topicQuizzes} />
          )}
        </TabsContent>
        
        <TabsContent value="article" className="pt-2">
          {articleQuizzes.length === 0 ? (
            <NoQuizMessage message="No article quizzes match your search criteria." />
          ) : (
            <QuizGrid quizzes={articleQuizzes} />
          )}
        </TabsContent>
      </Tabs>
    </section>
  );
};

export default QuizList;
