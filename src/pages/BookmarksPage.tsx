
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ArticleCard from "@/components/news/ArticleCard";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { Download, Trash2, WifiOff, Wifi, ArrowLeft } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface BookmarkedArticle {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  author: {
    name: string;
  };
  readTime: string;
  likes: number;
}

const BookmarksPage = () => {
  const navigate = useNavigate();
  const [bookmarkedArticles, setBookmarkedArticles] = useState<BookmarkedArticle[]>([]);
  const [offlineArticles, setOfflineArticles] = useState<BookmarkedArticle[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true); // Default to true for demo
  const [activeTab, setActiveTab] = useState<string>("online");

  const goBack = () => {
    navigate(-1);
  };

  useEffect(() => {
    const checkLoginStatus = () => {
      const userData = localStorage.getItem('user');
      setIsLoggedIn(!!userData || true); // Always true for demo purposes
    };

    const fetchBookmarks = () => {
      // Get bookmarks from localStorage instead of mock data
      const savedBookmarks = localStorage.getItem('onlineBookmarks');
      if (savedBookmarks) {
        setBookmarkedArticles(JSON.parse(savedBookmarks));
      }
    };

    const fetchOfflineBookmarks = () => {
      const savedArticles = localStorage.getItem('offlineBookmarks');
      if (savedArticles) {
        setOfflineArticles(JSON.parse(savedArticles));
      }
    };

    checkLoginStatus();
    fetchBookmarks();
    fetchOfflineBookmarks();
  }, []);

  const handleClearBookmarks = () => {
    if (activeTab === "online") {
      if (window.confirm("Are you sure you want to remove all bookmarks?")) {
        setBookmarkedArticles([]);
        localStorage.removeItem('onlineBookmarks');
        toast.success("Bookmarks cleared", {
          description: "All bookmarks have been removed",
        });
      }
    } else {
      if (window.confirm("Are you sure you want to remove all offline bookmarks?")) {
        setOfflineArticles([]);
        localStorage.removeItem('offlineBookmarks');
        toast.success("Offline bookmarks cleared", {
          description: "All offline bookmarks have been removed",
        });
      }
    }
  };

  const handleSaveOffline = () => {
    localStorage.setItem('offlineBookmarks', JSON.stringify(bookmarkedArticles));
    setOfflineArticles(bookmarkedArticles);
    toast.success("Articles saved for offline reading", {
      description: "You can now access these articles without an internet connection",
    });
  };

  const handleRemoveOfflineBookmark = (articleId: string) => {
    const updatedOfflineArticles = offlineArticles.filter(article => article.id !== articleId);
    setOfflineArticles(updatedOfflineArticles);
    localStorage.setItem('offlineBookmarks', JSON.stringify(updatedOfflineArticles));
    toast.success("Article removed from offline bookmarks");
  };

  if (!isLoggedIn) {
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
          <div className="max-w-md mx-auto text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Sign in to view your bookmarks</h1>
            <p className="text-muted-foreground mb-6">
              Please log in or create an account to save and view your bookmarked articles.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-2 sm:space-y-0 sm:space-x-4">
              <Button onClick={() => navigate("/login")}>
                Login
              </Button>
              <Button variant="outline" onClick={() => navigate("/register")}>
                Sign Up
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const displayedArticles = activeTab === "online" ? bookmarkedArticles : offlineArticles;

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
          <h1 className="text-3xl font-bold mb-4">Your Bookmarks</h1>
          
          <Tabs defaultValue="online" value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="mb-4">
              <TabsTrigger value="online" className="flex items-center">
                <Wifi size={16} className="mr-2" />
                Online Bookmarks
                <Badge variant="outline" className="ml-2">{bookmarkedArticles.length}</Badge>
              </TabsTrigger>
              <TabsTrigger value="offline" className="flex items-center">
                <WifiOff size={16} className="mr-2" />
                Offline Bookmarks
                <Badge variant="outline" className="ml-2">{offlineArticles.length}</Badge>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="online">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <p className="text-muted-foreground mb-4 sm:mb-0">
                  {bookmarkedArticles.length} article{bookmarkedArticles.length !== 1 ? 's' : ''} saved for later reading
                </p>
                <div className="flex space-x-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleSaveOffline}
                    disabled={bookmarkedArticles.length === 0}
                  >
                    <Download size={16} className="mr-2" />
                    Save for Offline
                  </Button>
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={handleClearBookmarks}
                    disabled={bookmarkedArticles.length === 0}
                  >
                    <Trash2 size={16} className="mr-2" />
                    Clear All
                  </Button>
                </div>
              </div>
              
              {bookmarkedArticles.length === 0 ? (
                <div className="text-center py-16 bg-muted/30 rounded-lg">
                  <p className="text-muted-foreground mb-4">You haven't bookmarked any articles yet.</p>
                  <Button onClick={() => navigate("/")}>
                    Browse Articles
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {bookmarkedArticles.map((article) => (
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
                      isBookmarked={true}
                    />
                  ))}
                </div>
              )}
            </TabsContent>

            <TabsContent value="offline">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                <p className="text-muted-foreground mb-4 sm:mb-0">
                  {offlineArticles.length} article{offlineArticles.length !== 1 ? 's' : ''} saved for offline reading
                </p>
                <div className="flex space-x-2">
                  <Button 
                    variant="destructive" 
                    size="sm" 
                    onClick={handleClearBookmarks}
                    disabled={offlineArticles.length === 0}
                  >
                    <Trash2 size={16} className="mr-2" />
                    Clear All
                  </Button>
                </div>
              </div>
              
              {offlineArticles.length === 0 ? (
                <div className="text-center py-16 bg-muted/30 rounded-lg">
                  <p className="text-muted-foreground mb-4">You don't have any articles saved for offline reading.</p>
                  <Button 
                    onClick={() => setActiveTab("online")}
                    className="mb-2"
                  >
                    Go to Online Bookmarks
                  </Button>
                  <p className="text-sm text-muted-foreground mt-4">
                    Save articles for offline reading to access them without an internet connection.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {offlineArticles.map((article) => (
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
                      isBookmarked={true}
                    />
                  ))}
                </div>
              )}
              
              <div className="mt-6 p-4 bg-muted rounded-lg">
                <h3 className="font-semibold flex items-center">
                  <WifiOff className="mr-2" size={18} />
                  About Offline Mode
                </h3>
                <p className="text-sm text-muted-foreground mt-2">
                  Articles saved for offline reading are stored on your device and can be accessed
                  even when you don't have an internet connection. They will remain available
                  until you clear your browser data or remove them manually.
                </p>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default BookmarksPage;
