import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import AuthForm from "@/components/auth/AuthForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { toast } from "sonner";

// Common weak passwords that might appear in data breaches
const COMMON_WEAK_PASSWORDS = [
  "password",
  "123456",
  "qwerty",
  "admin",
  "welcome",
  "123456789",
  "12345678",
  "abc123",
  "password1",
  "admin123",
  "letmein",
];

const AuthPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [passwordError, setPasswordError] = useState("");

  const isLogin = location.pathname === "/login";

  const goBack = () => {
    navigate(-1);
  };

  // Check if password might be in a data breach
  const checkPasswordSecurity = (password: string): boolean => {
    // Simple check for common passwords that might be in data breaches
    const isCommonPassword = COMMON_WEAK_PASSWORDS.includes(password.toLowerCase());
    
    // Check if password is too simple (less than 8 chars or no special characters/numbers)
    const hasSpecialChars = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const hasNumbers = /\d/.test(password);
    const isSimplePassword = password.length < 8 || (!hasSpecialChars && !hasNumbers);
    
    return isCommonPassword || isSimplePassword;
  };

  // Handle form submission
  const handleSubmit = (data: { email: string; password: string; name?: string }) => {
    // Reset password error
    setPasswordError("");
    
    // Basic validation
    if (!data.email || !data.password || (!isLogin && !data.name)) {
      toast.error("Please fill in all fields");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(data.email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    // Basic password validation
    if (data.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    // For login, don't check password security
    if (!isLogin && checkPasswordSecurity(data.password)) {
      setPasswordError("The password you entered might be in a data breach. Please use a stronger password.");
      toast.error("Security risk detected", {
        description: "Please use a stronger password with at least 8 characters including numbers or special characters.",
      });
      return;
    }

    // In a real app, this would send the data to your backend
    console.log("Auth data:", data);
    
    // For login mode, check if user exists in localStorage
    if (isLogin) {
      // Simple mock authentication for demo purposes
      const mockUser = {
        email: "demo@example.com",
        password: "Demo123!",
      };
      
      // Check if email and password match our mock user
      if (data.email === mockUser.email && data.password === mockUser.password) {
        // Login successful
        localStorage.setItem('user', JSON.stringify({
          name: "Demo User",
          email: data.email,
          avatar: '/placeholder.svg'
        }));
        
        toast.success("Login successful", {
          description: "Welcome back to NewsQuizVerse!"
        });
        
        navigate("/");
      } else {
        // For demo purposes, also allow any email with password "password123"
        if (data.password === "password123") {
          localStorage.setItem('user', JSON.stringify({
            name: "Test User",
            email: data.email,
            avatar: '/placeholder.svg'
          }));
          
          toast.success("Login successful", {
            description: "Welcome to NewsQuizVerse!"
          });
          
          navigate("/");
        } else {
          toast.error("Login failed", {
            description: "Incorrect email or password. Try demo@example.com / Demo123! or any email with password123"
          });
        }
      }
      return;
    }
    
    // For registration
    localStorage.setItem('user', JSON.stringify({
      name: data.name,
      email: data.email,
      avatar: '/placeholder.svg'
    }));
    
    // Show success toast
    toast.success("Account created", {
      description: "Your account has been created successfully."
    });
    
    // Redirect to home page
    navigate("/");
  };

  // Handle Google authentication
  const handleGoogleAuth = () => {
    // In a real app, this would trigger Google OAuth flow
    console.log("Google auth requested");
    
    // Mock Google auth for demo purposes
    localStorage.setItem('user', JSON.stringify({
      name: "Google User",
      email: "google.user@example.com",
      avatar: '/placeholder.svg'
    }));
    
    toast.success("Google login successful", {
      description: "Welcome to NewsQuizVerse!",
    });
    
    // Redirect to home page
    navigate("/");
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-12">
        <Button 
          variant="ghost" 
          size="sm" 
          className="mb-4 flex items-center"
          onClick={goBack}
        >
          <ArrowLeft size={16} className="mr-2" /> Back
        </Button>
        
        <div className="max-w-md mx-auto">
          <AuthForm
            type={isLogin ? "login" : "register"}
            onSubmit={handleSubmit}
            onGoogleAuth={handleGoogleAuth}
            passwordError={passwordError}
          />
          
          <div className="text-center mt-6">
            {isLogin ? (
              <p className="text-sm">
                Don't have an account?{" "}
                <button 
                  onClick={() => navigate("/register")} 
                  className="text-primary hover:underline font-medium"
                >
                  Sign up
                </button>
              </p>
            ) : (
              <p className="text-sm">
                Already have an account?{" "}
                <button 
                  onClick={() => navigate("/login")} 
                  className="text-primary hover:underline font-medium"
                >
                  Log in
                </button>
              </p>
            )}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default AuthPage;
