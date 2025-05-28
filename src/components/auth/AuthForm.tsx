
import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Eye, EyeOff, LogIn, UserPlus, AlertCircle } from "lucide-react";
import { FcGoogle } from "react-icons/fc";

interface AuthFormProps {
  type: "login" | "register";
  onSubmit: (data: {
    email: string;
    password: string;
    name?: string;
  }) => void;
  onGoogleAuth: () => void;
  passwordError?: string;
}

const AuthForm = ({ type, onSubmit, onGoogleAuth, passwordError }: AuthFormProps) => {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });
  
  const [showPassword, setShowPassword] = useState(false);
  
  const isLogin = type === "login";
  const title = isLogin ? "Welcome Back" : "Create Account";
  const buttonText = isLogin ? "Login" : "Sign Up";
  const Icon = isLogin ? LogIn : UserPlus;
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };
  
  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader>
        <CardTitle className="text-2xl font-bold text-center">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                placeholder="Your name"
                value={formData.name}
                onChange={handleChange}
                required={!isLogin}
              />
            </div>
          )}
          
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="Your email address"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <div className="relative">
              <Input
                id="password"
                name="password"
                type={showPassword ? "text" : "password"}
                placeholder="Your password"
                value={formData.password}
                onChange={handleChange}
                required
                className={passwordError ? "border-destructive" : ""}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="absolute right-0 top-0 h-full"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </Button>
            </div>
            
            {passwordError && (
              <div className="flex items-center mt-2 text-destructive text-sm">
                <AlertCircle className="w-4 h-4 mr-1" />
                {passwordError}
              </div>
            )}

            {!isLogin && !passwordError && (
              <p className="text-xs text-muted-foreground mt-1">
                Password should be at least 8 characters and include numbers or special characters.
              </p>
            )}
          </div>
          
          <Button type="submit" className="w-full">
            <Icon className="mr-2" size={18} />
            {buttonText}
          </Button>
        </form>
        
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border"></div>
          </div>
          <div className="relative flex justify-center text-xs uppercase">
            <span className="bg-card px-2 text-muted-foreground">or</span>
          </div>
        </div>
        
        <Button
          type="button"
          variant="outline"
          className="w-full"
          onClick={onGoogleAuth}
        >
          <FcGoogle className="mr-2" size={20} />
          Continue with Google
        </Button>
      </CardContent>
    </Card>
  );
};

export default AuthForm;
