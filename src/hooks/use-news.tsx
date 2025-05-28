
import { useState, useEffect } from 'react';
import { toast } from 'sonner';
import { createClient } from '@supabase/supabase-js';

interface NewsArticle {
  title: string;
  excerpt: string;
  source: string;
  url: string;
  date: string;
  category: string;
}

const mockNewsData = [
  {
    title: "Latest Technology Breakthroughs in 2025",
    excerpt: "Explore the revolutionary advancements in AI, quantum computing, and biotechnology that are shaping our future.",
    source: "Tech Daily",
    url: "#",
    date: "2025-05-15",
    category: "Technology"
  },
  {
    title: "Global Climate Summit Reaches Historic Agreement",
    excerpt: "World leaders commit to ambitious carbon reduction targets and substantial funding for renewable energy initiatives.",
    source: "World Report",
    url: "#",
    date: "2025-05-14",
    category: "World"
  },
  {
    title: "Stock Markets Hit All-Time High as Economy Rebounds",
    excerpt: "Investors celebrate as markets surge following positive economic indicators and strong corporate earnings reports.",
    source: "Business News",
    url: "#",
    date: "2025-05-13",
    category: "Business"
  }
];

export const useNews = (source: string) => {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
  const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
  const supabase = createClient(supabaseUrl, supabaseKey);

  useEffect(() => {
    const fetchNews = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase.functions.invoke('fetch-news', {
          body: { source }
        });

        if (error) {
          console.error('Error fetching news:', error);
          toast.error('Unable to fetch news', { 
            description: 'Using sample news articles instead.'
          });
          setArticles(mockNewsData);
          return;
        }

        if (data && data.articles) {
          setArticles(data.articles);
        } else {
          // Fallback to mock data if no articles
          setArticles(mockNewsData);
        }
      } catch (error) {
        console.error('Error:', error);
        toast.error('Unable to fetch news', { 
          description: 'Using sample news articles instead.'
        });
        setArticles(mockNewsData);
      } finally {
        setLoading(false);
      }
    };

    fetchNews();
  }, [source, supabase]);

  return {
    articles,
    loading
  };
};
