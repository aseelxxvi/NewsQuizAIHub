import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { getBookmarkedArticles } from "@/services/mockData";
import ArticleCard from "@/components/news/ArticleCard";
import QuizHistoryTable from "@/components/quiz/QuizHistoryTable";

export function ProfilePage() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [recentBookmarks, setRecentBookmarks] = useState<any[]>([]);
  
  const [profile, setProfile] = useState({
    name: "John Doe",
    email: "john.doe@example.com",
    avatarUrl: "https://i.pravatar.cc/150?img=8",
  });
  
  useEffect(() => {
    // In a real app, this would check if user is logged in
    // and fetch their profile data from the backend
    setIsLoggedIn(true);
    
    // Fetch recent bookmarks
    const bookmarks = getBookmarkedArticles();
    setRecentBookmarks(bookmarks.slice(0, 3));
  }, []);
  
  const handleProfileUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, this would send the updated profile to your backend
    toast.success("Profile updated", {
      description: "Your profile information has been updated successfully.",
    });
  };
  
  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      // In a real app, this would upload the image to your backend or cloud storage
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          setProfile({
            ...profile,
            avatarUrl: event.target.result.toString(),
          });
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };
  
  const handleLogout = () => {
    // In a real app, this would clear the user's session/tokens
    toast.success("Logged out", {
      description: "You have been successfully logged out.",
    });
    navigate("/");
  };
  
  if (!isLoggedIn) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="max-w-md mx-auto text-center py-16">
            <h1 className="text-2xl font-bold mb-4">Sign in to view your profile</h1>
            <p className="text-muted-foreground mb-6">
              Please log in or create an account to access your profile.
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

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 mb-8">
            <div className="flex flex-col items-center">
              <div className="relative">
                <Avatar className="w-32 h-32 border-4 border-background">
                  <AvatarImage src={profile.avatarUrl} alt={profile.name} />
                  <AvatarFallback>{profile.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <label 
                  htmlFor="avatar-upload" 
                  className="absolute bottom-0 right-0 bg-primary text-primary-foreground rounded-full p-2 cursor-pointer"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 21h-3.15a1 1 0 0 1-.77-.37l-2.36-2.91a6.81 6.81 0 0 0-10.58.26 1 1 0 0 1-1.78-.5c-1.36-9.15 5.13-16.59 14.3-17.3a15.94 15.94 0 0 1 17.7 15.14c.08 1.2-1.61 1.72-2.22.85l-.89-1.27a.8.8 0 0 0-1.29 0L19.8 16A4 4 0 0 1 16 18z"/>
                    <path d="m3 21 1.41-1.41"/>
                    <path d="M11.1 13.6a2 2 0 0 0 2.8 0"/>
                    <path d="M18 15c.17-2.3-.71-4.77-2.4-6.59"/>
                  </svg>
                  <span className="sr-only">Change avatar</span>
                </label>
                <input 
                  type="file" 
                  id="avatar-upload" 
                  accept="image/*" 
                  className="hidden" 
                  onChange={handleAvatarChange}
                />
              </div>
              <h1 className="text-2xl font-bold mt-4">{profile.name}</h1>
              <p className="text-muted-foreground">{profile.email}</p>
            </div>
            
            <div className="flex-grow w-full">
              <Tabs defaultValue="profile" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="profile">Profile</TabsTrigger>
                  <TabsTrigger value="history">Quiz History</TabsTrigger>
                  <TabsTrigger value="bookmarks">Bookmarks</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                
                <TabsContent value="profile" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Profile Information</CardTitle>
                      <CardDescription>
                        Update your personal information here
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <form onSubmit={handleProfileUpdate} className="space-y-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Name</Label>
                          <Input 
                            id="name" 
                            value={profile.name} 
                            onChange={(e) => setProfile({...profile, name: e.target.value})}
                          />
                        </div>
                        
                        <div className="space-y-2">
                          <Label htmlFor="email">Email</Label>
                          <Input 
                            id="email" 
                            type="email" 
                            value={profile.email} 
                            onChange={(e) => setProfile({...profile, email: e.target.value})}
                          />
                        </div>
                        
                        <Button type="submit">Save Changes</Button>
                      </form>
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="history" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Quiz History</CardTitle>
                      <CardDescription>
                        View your past quiz results and track your progress
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <QuizHistoryTable />
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="bookmarks" className="mt-6">
                  <Card>
                    <CardHeader>
                      <div className="flex justify-between items-center">
                        <div>
                          <CardTitle>Recent Bookmarks</CardTitle>
                          <CardDescription>Articles you've saved for later</CardDescription>
                        </div>
                        <Button variant="outline" size="sm" onClick={() => navigate("/bookmarks")}>
                          View All
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      {recentBookmarks.length === 0 ? (
                        <div className="text-center py-8">
                          <p className="text-muted-foreground">You haven't bookmarked any articles yet.</p>
                        </div>
                      ) : (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {recentBookmarks.map((article) => (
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
                    </CardContent>
                  </Card>
                </TabsContent>
                
                <TabsContent value="settings" className="mt-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Account Settings</CardTitle>
                      <CardDescription>
                        Manage your account preferences
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div>
                        <h3 className="text-lg font-medium mb-2">Password</h3>
                        <Button variant="outline">Change Password</Button>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-medium mb-2">Notifications</h3>
                        <div className="flex items-center space-x-2">
                          <input 
                            type="checkbox" 
                            id="email-notifications" 
                            className="h-4 w-4 rounded border-gray-300" 
                          />
                          <Label htmlFor="email-notifications">Email notifications</Label>
                        </div>
                      </div>
                      
                      <div>
                        <h3 className="text-lg font-medium mb-2">Account Actions</h3>
                        <Button variant="destructive" onClick={handleLogout}>
                          Log Out
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

export default ProfilePage;
