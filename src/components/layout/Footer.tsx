
import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground mt-12">
      <div className="container mx-auto max-w-7xl px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">NewsQuizVerse</h3>
            <p className="text-sm text-primary-foreground/80">
              Your source for news and interactive quizzes. Stay informed and test your knowledge
              all in one place.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Categories</h4>
            <ul className="space-y-2">
              <li><Link to="/category/world" className="text-sm hover:underline">World</Link></li>
              <li><Link to="/category/business" className="text-sm hover:underline">Business</Link></li>
              <li><Link to="/category/technology" className="text-sm hover:underline">Technology</Link></li>
              <li><Link to="/category/science" className="text-sm hover:underline">Science</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Features</h4>
            <ul className="space-y-2">
              <li><Link to="/quizzes" className="text-sm hover:underline">Quizzes</Link></li>
              <li><Link to="/bookmarks" className="text-sm hover:underline">Bookmarks</Link></li>
              <li><Link to="/leaderboard" className="text-sm hover:underline">Leaderboard</Link></li>
              <li><Link to="/about" className="text-sm hover:underline">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Account</h4>
            <ul className="space-y-2">
              <li><Link to="/login" className="text-sm hover:underline">Login</Link></li>
              <li><Link to="/register" className="text-sm hover:underline">Sign Up</Link></li>
              <li><Link to="/profile" className="text-sm hover:underline">Profile</Link></li>
              <li><Link to="/bookmarks" className="text-sm hover:underline">Bookmarks</Link></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-primary-foreground/20 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-primary-foreground/70">
            &copy; {year} NewsQuizVerse. All rights reserved.
          </p>
          <div className="flex mt-4 md:mt-0 space-x-6">
            <Link to="/about" className="text-sm hover:underline">About Us</Link>
            <Link to="/about" className="text-sm hover:underline">Terms of Use</Link>
            <Link to="/about" className="text-sm hover:underline">Contact Us</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
