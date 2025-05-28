
import React from "react";
import { Link } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { getCategoryFallbackImage } from "@/utils/imageUtils";

interface RelatedArticle {
  id: string;
  title: string;
  excerpt: string;
  image: string;
  category: string;
}

interface RelatedArticlesProps {
  articles: RelatedArticle[];
}

const RelatedArticles = ({ articles }: RelatedArticlesProps) => {
  return (
    <div className="mb-8">
      <h3 className="font-bold text-xl mb-6">Related Articles</h3>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {articles.map((article) => (
          <Link to={`/article/${article.id}`} key={article.id}>
            <Card className="h-full hover:shadow-md transition-shadow duration-300">
              <div className="relative h-40 overflow-hidden">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = getCategoryFallbackImage(article.category, article.title);
                    target.onerror = null;
                  }}
                />
              </div>
              
              <CardContent className="p-4">
                <Badge variant="outline" className="mb-2">
                  {article.category}
                </Badge>
                <h4 className="font-medium mb-1 line-clamp-2">{article.title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {article.excerpt}
                </p>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default RelatedArticles;
