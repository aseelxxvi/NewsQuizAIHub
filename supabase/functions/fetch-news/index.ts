
import "https://deno.land/x/xhr@0.1.0/mod.ts";
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { source } = await req.json();
    const newsApiKey = Deno.env.get('NEWSAPI_KEY');

    if (!newsApiKey) {
      return new Response(
        JSON.stringify({ error: 'NewsAPI key is not configured' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const response = await fetch(`https://newsapi.org/v2/top-headlines?sources=${source.toLowerCase()}&apiKey=${newsApiKey}`);

    if (!response.ok) {
      throw new Error(`Failed to fetch news: ${response.statusText}`);
    }

    const data = await response.json();
    
    // Transform NewsAPI response format to match our application's format
    const articles = data.articles.map((article: any) => ({
      title: article.title,
      excerpt: article.description,
      source: article.source.name,
      url: article.url,
      date: article.publishedAt,
      category: 'news' // NewsAPI doesn't provide category, so we default to 'news'
    }));

    return new Response(JSON.stringify({ articles }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  } catch (error) {
    console.error('Error fetching news:', error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
