import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Newspaper, Brain, Award, Users, BookOpen, Globe, ArrowLeft } from "lucide-react";

const AboutPage = () => {
  const navigate = useNavigate();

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

        <div className="mb-12 text-center max-w-3xl mx-auto">
          <h1 className="text-4xl font-bold mb-4">About NewsQuizVerse</h1>
          <p className="text-xl text-muted-foreground">
            Where news and knowledge intersect to create an engaging learning experience
          </p>
        </div>

        <div className="mb-16">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="mb-4 text-lg">
                At NewsQuizVerse, we believe that staying informed should be engaging, 
                interactive, and rewarding. Our mission is to transform how people consume news 
                by blending quality journalism with the excitement of knowledge testing.
              </p>
              <p className="mb-4 text-lg">
                We're committed to making current events accessible and memorable through our 
                unique quiz format that challenges readers to retain and reflect on the information 
                they consume.
              </p>
              <p className="text-lg">
                Whether you're a casual news reader or a dedicated knowledge seeker, 
                NewsQuizVerse offers a fresh approach to staying updated with world events 
                while having fun and competing with others.
              </p>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img 
                src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81"
                alt="Team collaborating"
                className="w-full h-auto object-cover"
                style={{ minHeight: "300px" }}
              />
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold mb-10 text-center">What Makes Us Different</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                    <Newspaper className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Quality News Coverage</h3>
                <p className="text-muted-foreground text-center">
                  We curate news from trusted sources across a variety of topics, ensuring you get a balanced perspective on world events.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                    <Brain className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Interactive Quizzing</h3>
                <p className="text-muted-foreground text-center">
                  Our unique quiz format challenges you to retain information and tests your understanding of current events.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="bg-primary/10 rounded-full w-16 h-16 flex items-center justify-center mx-auto">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-center mb-2">Community Learning</h3>
                <p className="text-muted-foreground text-center">
                  Join a community of like-minded individuals who enjoy staying informed and challenging their knowledge.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold">Our Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center text-center">
              <Award className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Accuracy</h3>
              <p className="text-muted-foreground">We prioritize factual reporting and verify all information before publication.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <BookOpen className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Education</h3>
              <p className="text-muted-foreground">We believe in making learning engaging and accessible for everyone.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Globe className="h-12 w-12 text-primary mb-4" />
              <h3 className="text-xl font-semibold mb-2">Global Perspective</h3>
              <p className="text-muted-foreground">We cover diverse viewpoints and stories from around the world.</p>
            </div>
          </div>
        </div>

        <div className="bg-card p-8 rounded-lg shadow-md border max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4">Join Our Community</h2>
          <p className="mb-6">
            Become part of NewsQuizVerse today and transform how you consume and interact with news.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/register" className="bg-primary text-primary-foreground px-6 py-2 rounded-md font-medium hover:bg-primary/90 transition-colors">
              Sign Up Now
            </a>
            <a href="/contact" className="bg-secondary text-secondary-foreground px-6 py-2 rounded-md font-medium hover:bg-secondary/90 transition-colors">
              Contact Us
            </a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AboutPage;
