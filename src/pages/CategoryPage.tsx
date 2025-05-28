
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/news/ArticleCard";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { articles, Article } from "@/services/mockData";

const CategoryPage = () => {
  const { category } = useParams();
  const navigate = useNavigate();
  
  // Fix case sensitivity issue by making the comparison case-insensitive
  const categoryArticles = articles.filter(
    (article) => article.category.toLowerCase() === category?.toLowerCase()
  );

  const goBack = () => {
    navigate(-1);
  };

  console.log('Category from URL:', category);
  console.log('Available articles:', articles.map(a => ({ id: a.id, category: a.category })));
  console.log('Filtered articles:', categoryArticles.map(a => ({ id: a.id, category: a.category })));

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <Button 
          variant="ghost" 
          size="sm" 
          className="mb-4 flex items-center hover:bg-muted"
          onClick={goBack}
        >
          <ArrowLeft size={16} className="mr-2 text-primary" /> Back
        </Button>

        <div className="mb-8">
          <h1 className="text-3xl font-bold capitalize mb-4">{category}</h1>
          <p className="text-muted-foreground">
            Latest news and articles from the {category} category.
          </p>
        </div>

        {categoryArticles.length === 0 ? (
          <div className="text-center py-12 bg-muted/30 rounded-lg">
            <p className="text-muted-foreground">No articles found in this category.</p>
            <p className="text-sm text-muted-foreground mt-2">
              Available categories: {Array.from(new Set(articles.map(a => a.category))).join(", ")}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryArticles.map((article: Article) => (
              <ArticleCard
                key={article.id}
                id={article.id}
                title={article.title}
                excerpt={article.excerpt}
                category={article.category}
                image={article.image}
                date={article.date}
                author={article.author.name}
                readTime={article.readTime}
                likes={article.likes}
              />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;
