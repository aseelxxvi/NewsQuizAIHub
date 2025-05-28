import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { 
  MoonIcon, 
  SunIcon, 
  SearchIcon, 
  MenuIcon, 
  XIcon, 
  UserIcon,
  BookmarkIcon,
  LogOutIcon
} from "lucide-react";
import { useTheme } from "@/hooks/use-theme";
import { useIsMobile } from "@/hooks/use-mobile";
import { 
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { toast } from "sonner";

const Navbar = () => {
  const { theme, actualTheme, setTheme } = useTheme();
  const isMobile = useIsMobile();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string; avatar: string } | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  
  const categories = [
    { name: "World", path: "/category/world" },
    { name: "Business", path: "/category/business" },
    { name: "Technology", path: "/category/technology" },
    { name: "Science", path: "/category/science" },
    { name: "Health", path: "/category/health" },
    { name: "Sports", path: "/category/sports" },
  ];

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) {
      setIsLoggedIn(true);
      setUser(JSON.parse(userData));
    } else {
      setIsLoggedIn(false);
      setUser(null);
    }
  }, []);

  const toggleTheme = () => {
    console.log(`Current theme: ${theme}, actual: ${actualTheme}`);
    const newTheme = actualTheme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    toast.success(`Switched to ${newTheme} mode`);
  };

  const handleLogout = () => {
    localStorage.removeItem('user');
    setIsLoggedIn(false);
    setUser(null);
    toast.success("Logged out successfully");
    navigate("/");
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/category/${searchQuery.toLowerCase()}`);
      toast.success(`Searching for "${searchQuery}"`);
    }
  };

  return (
    <header className="w-full bg-background border-b border-border sticky top-0 z-50">
      <div className="container max-w-7xl mx-auto px-4 py-3 flex flex-col">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold text-primary">NewsQuizVerse</h1>
          </Link>

          {isMobile ? (
            <div className="flex items-center space-x-2">
              <Button onClick={toggleTheme} size="icon" variant="ghost" className="hover:bg-muted">
                {actualTheme === "dark" ? 
                  <SunIcon size={20} className="text-yellow-500 hover:text-yellow-400" /> : 
                  <MoonIcon size={20} className="text-blue-600 hover:text-blue-500" />
                }
              </Button>
              <Button onClick={() => setIsMenuOpen(!isMenuOpen)} size="icon" variant="ghost" className="hover:bg-muted">
                {isMenuOpen ? 
                  <XIcon size={20} className="text-red-500 hover:text-red-400" /> : 
                  <MenuIcon size={20} className="text-primary hover:text-primary/80" />
                }
              </Button>
            </div>
          ) : (
            <div className="flex items-center space-x-4">
              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline" className="w-10 h-10 rounded-full p-0 hover:bg-muted border-primary/20">
                    <SearchIcon size={18} className="text-primary hover:text-primary/80" />
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-80 bg-popover border border-border shadow-lg">
                  <form onSubmit={handleSearch} className="flex items-center space-x-2">
                    <Input 
                      placeholder="Search articles..." 
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="bg-background border-input"
                    />
                    <Button type="submit" size="sm">Search</Button>
                  </form>
                </PopoverContent>
              </Popover>
              
              <Button onClick={toggleTheme} size="icon" variant="ghost" className="hover:bg-muted">
                {actualTheme === "dark" ? 
                  <SunIcon size={20} className="text-yellow-500 hover:text-yellow-400" /> : 
                  <MoonIcon size={20} className="text-blue-600 hover:text-blue-500" />
                }
              </Button>
              
              {isLoggedIn ? (
                <>
                  <Link to="/bookmarks">
                    <Button variant="ghost" size="icon" className="relative hover:bg-muted">
                      <BookmarkIcon size={20} className="text-orange-500 hover:text-orange-400" />
                    </Button>
                  </Link>

                  <Popover>
                    <PopoverTrigger asChild>
                      <Button variant="ghost" size="icon" className="rounded-full hover:bg-muted">
                        <UserIcon size={20} className="text-green-600 hover:text-green-500" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-56 bg-popover border border-border shadow-lg" align="end">
                      <div className="space-y-3">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                            <UserIcon size={20} className="text-primary" />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{user?.name}</p>
                            <p className="text-xs text-muted-foreground">{user?.email}</p>
                          </div>
                        </div>
                        <div className="flex flex-col space-y-1">
                          <Link to="/profile">
                            <Button variant="ghost" size="sm" className="justify-start w-full hover:bg-muted">
                              Profile
                            </Button>
                          </Link>
                          <Link to="/bookmarks">
                            <Button variant="ghost" size="sm" className="justify-start w-full hover:bg-muted">
                              Bookmarks
                            </Button>
                          </Link>
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            className="justify-start w-full text-destructive hover:bg-destructive/10"
                            onClick={handleLogout}
                          >
                            <LogOutIcon size={16} className="mr-2" />
                            Logout
                          </Button>
                        </div>
                      </div>
                    </PopoverContent>
                  </Popover>
                </>
              ) : (
                <div className="flex items-center space-x-2">
                  <Link to="/login">
                    <Button variant="outline" size="sm">Login</Button>
                  </Link>
                  <Link to="/register">
                    <Button size="sm">Sign Up</Button>
                  </Link>
                </div>
              )}
            </div>
          )}
        </div>
        
        {!isMobile && (
          <nav className="flex mt-4 justify-between items-center">
            <ul className="flex space-x-6">
              {categories.map((category) => (
                <li key={category.name}>
                  <Link 
                    to={category.path} 
                    className="text-sm font-medium relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 hover:after:origin-bottom-left transition-colors text-foreground"
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link 
                  to="/quizzes" 
                  className="text-sm font-bold text-accent hover:text-accent/80 transition-colors relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-accent after:origin-bottom-right after:transition-transform after:duration-300 hover:after:scale-x-100 hover:after:origin-bottom-left"
                >
                  Quizzes
                </Link>
              </li>
              <li>
                <Link 
                  to="/leaderboard" 
                  className="text-sm font-medium relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 hover:after:origin-bottom-left transition-colors text-foreground"
                >
                  Leaderboard
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="text-sm font-medium relative after:content-[''] after:absolute after:w-full after:scale-x-0 after:h-0.5 after:bottom-0 after:left-0 after:bg-primary after:origin-bottom-right after:transition-transform after:duration-300 hover:text-primary hover:after:scale-x-100 hover:after:origin-bottom-left transition-colors text-foreground"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </nav>
        )}
        
        {isMobile && isMenuOpen && (
          <div className="mt-4 py-4 border-t border-border animate-fade-in">
            <div className="grid grid-cols-2 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.name}
                  to={category.path}
                  className="text-sm font-medium hover:text-primary transition-colors py-2 text-foreground"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {category.name}
                </Link>
              ))}
              <Link
                to="/quizzes"
                className="text-sm font-bold text-accent hover:text-accent/80 transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Quizzes
              </Link>
              <Link
                to="/leaderboard"
                className="text-sm font-medium hover:text-primary transition-colors py-2 text-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                Leaderboard
              </Link>
              <Link
                to="/about"
                className="text-sm font-medium hover:text-primary transition-colors py-2 text-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                About Us
              </Link>
            </div>
            <div className="mt-4 pt-4 border-t border-border flex flex-col space-y-2">
              {isLoggedIn ? (
                <>
                  <Link to="/bookmarks" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start hover:bg-muted">
                      <BookmarkIcon size={18} className="mr-2 text-orange-500" />
                      Bookmarks
                    </Button>
                  </Link>
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="ghost" className="w-full justify-start hover:bg-muted">
                      <UserIcon size={18} className="mr-2 text-green-600" />
                      Profile
                    </Button>
                  </Link>
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start text-destructive hover:bg-destructive/10"
                    onClick={() => {
                      handleLogout();
                      setIsMenuOpen(false);
                    }}
                  >
                    <LogOutIcon size={18} className="mr-2" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button variant="outline" className="w-full">Login</Button>
                  </Link>
                  <Link to="/register" onClick={() => setIsMenuOpen(false)}>
                    <Button className="w-full">Sign Up</Button>
                  </Link>
                </>
              )}
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <form onSubmit={handleSearch}>
                <div className="relative flex">
                  <SearchIcon size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                  <Input 
                    placeholder="Search articles..." 
                    className="pl-10 bg-background border-input" 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  <Button type="submit" className="ml-2">Search</Button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

export default Navbar;
