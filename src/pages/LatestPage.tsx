
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/news/ArticleCard";
import NewsSourceSelector from "@/components/news/NewsSourceSelector";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useNews } from "@/hooks/use-news";

const LatestPage = () => {
  const navigate = useNavigate();
  const [selectedSource, setSelectedSource] = useState("bbc-news");
  const { articles, loading } = useNews(selectedSource); // Removed apiKey, setApiKey

  const goBack = () => {
    navigate(-1);
  };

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

        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-4">Latest News</h1>
          <p className="text-muted-foreground mb-6">
            Stay updated with the latest news from your favorite sources.
          </p>

          <NewsSourceSelector
            selectedSource={selectedSource}
            onSourceChange={setSelectedSource}
          />
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-[400px] animate-pulse bg-muted rounded-lg" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.map((article, index) => (
              <ArticleCard
                key={index}
                id={`${selectedSource}-${index}`}
                title={article.title}
                excerpt={article.excerpt}
                category={article.category}
                image="/placeholder.svg"
                date={article.date}
                author={article.source}
                readTime="3 min"
                likes={0}
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default LatestPage;
