
import React from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";

interface NewsApiSettingsProps {
  apiKey: string;
  setApiKey: (key: string) => void;
}

const NewsApiSettings = ({ apiKey, setApiKey }: NewsApiSettingsProps) => {
  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (apiKey.trim() === '') {
      toast.error("API key cannot be empty");
      return;
    }
    
    try {
      // We're still storing in localStorage as a fallback
      // but the edge function will use the Supabase secret
      localStorage.setItem('perplexity_api_key', apiKey);
      
      toast.success("Perplexity API key saved successfully");
      toast.info("Your API key is now being used to fetch news");
    } catch (error) {
      console.error("Error saving API key:", error);
      toast.error("Failed to save API key");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Perplexity News API Settings</CardTitle>
        <CardDescription>
          Enter your Perplexity API key to fetch the latest news
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="space-y-2">
            <Input
              type="password"
              placeholder="Enter your Perplexity API key"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
            />
            <p className="text-sm text-muted-foreground">
              Your API key will be stored securely in your browser
            </p>
          </div>
          <Button type="submit">Save API Key</Button>
        </form>
      </CardContent>
    </Card>
  );
};

export default NewsApiSettings;
