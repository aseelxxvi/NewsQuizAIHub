
import React from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FeaturedArticle from "@/components/news/FeaturedArticle";
import ArticleCard from "@/components/news/ArticleCard";
import QuizCard from "@/components/quiz/QuizCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { articles, quizzes } from "@/services/mockData";

const Index = () => {
  const navigate = useNavigate();
  const featuredArticle = articles[0];
  const latestArticles = articles.slice(1, 7);
  const popularQuizzes = quizzes.slice(0, 3);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <div className="container mx-auto px-4 py-8">
          {/* Featured Article */}
          <section className="mb-12">
            {featuredArticle && (
              <FeaturedArticle 
                id={featuredArticle.id} 
                title={featuredArticle.title}
                excerpt={featuredArticle.excerpt}
                category={featuredArticle.category}
                image={featuredArticle.image}
                date={featuredArticle.date}
                author={featuredArticle.author.name}
                readTime={featuredArticle.readTime}
                likes={featuredArticle.likes}
              />
            )}
          </section>

          {/* Latest News Tabs */}
          <section className="mb-12">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Latest News</h2>
            </div>

            <Tabs defaultValue="all" className="w-full">
              <TabsList className="mb-6">
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="technology">Technology</TabsTrigger>
                <TabsTrigger value="world">World</TabsTrigger>
                <TabsTrigger value="science">Science</TabsTrigger>
              </TabsList>
              
              <TabsContent value="all" className="pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {latestArticles.map((article) => (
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
              </TabsContent>
              
              <TabsContent value="technology" className="pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {latestArticles
                    .filter(article => article.category === "Technology")
                    .map((article) => (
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
              </TabsContent>
              
              <TabsContent value="world" className="pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {latestArticles
                    .filter(article => article.category === "World")
                    .map((article) => (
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
              </TabsContent>
              
              <TabsContent value="science" className="pt-2">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {latestArticles
                    .filter(article => article.category === "Science")
                    .map((article) => (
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
              </TabsContent>
            </Tabs>
          </section>

          {/* Popular Quizzes */}
          <section>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Popular Quizzes</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {popularQuizzes.map((quiz) => (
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
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;
