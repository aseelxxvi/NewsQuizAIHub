import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleDetail from "@/components/news/ArticleDetail";
import { Article, getArticleById, getRelatedArticlesById } from "@/services/mockData";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const ArticlePage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [article, setArticle] = useState<Article | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (id) {
      // In a real app, this would be an API call
      const fetchedArticle = getArticleById(id);
      const fetchedRelated = getRelatedArticlesById(id);
      
      setArticle(fetchedArticle || null);
      setRelatedArticles(fetchedRelated);
      setIsLoading(false);
      
      // Scroll to top when article changes
      window.scrollTo(0, 0);
    }
  }, [id]);

  const goBack = () => {
    navigate(-1);
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Button 
            variant="ghost" 
            size="sm" 
            className="mb-4 flex items-center"
            onClick={goBack}
          >
            <ArrowLeft size={16} className="mr-2" /> Back
          </Button>
          <div className="flex items-center justify-center min-h-[50vh]">
            <div className="animate-pulse-light">Loading article...</div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <Button 
            variant="ghost" 
            size="sm" 
            className="mb-4 flex items-center"
            onClick={goBack}
          >
            <ArrowLeft size={16} className="mr-2" /> Back
          </Button>
          <div className="flex items-center justify-center min-h-[50vh]">
            <h1 className="text-2xl font-bold">Article not found</h1>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          size="sm" 
          className="mb-4 flex items-center"
          onClick={goBack}
        >
          <ArrowLeft size={16} className="mr-2" /> Back
        </Button>
        <ArticleDetail
          id={article.id}
          title={article.title}
          content={article.content}
          category={article.category}
          image={article.image}
          date={article.date}
          author={article.author}
          readTime={article.readTime}
          likes={article.likes}
          comments={article.comments || []}
          relatedArticles={relatedArticles}
          hasQuiz={article.hasQuiz}
        />
      </main>
      <Footer />
    </div>
  );
};

export default ArticlePage;
