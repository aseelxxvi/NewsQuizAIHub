
import { getSpecificContentImage } from './contentMatcher';
import { generateImageId } from './imageGenerator';
import { extractKeywords } from './keywordExtractor';
import { getCategoryFallbackImage } from './categoryImages';

export const generateContentSpecificImage = (title: string, category: string, content?: string): string => {
  // Check for specific content matches first
  const specificImage = getSpecificContentImage(title, content);
  if (specificImage) {
    return specificImage;
  }
  
  // Extract keywords from title and content to generate more specific images
  const keywords = extractKeywords(title, content);
  
  // Create a more specific image URL based on content
  if (keywords.length > 0) {
    const imageId = generateImageId(title, keywords[0]);
    return `https://images.unsplash.com/${imageId}?w=800&h=400&fit=crop&q=80`;
  }
  
  // Fallback to category-specific images with unique IDs
  return getCategoryFallbackImage(category, title);
};

export const getQuizSpecificImage = (quizTitle: string, category: string, questions?: any[]): string => {
  // Check for specific content first
  const specificImage = getSpecificContentImage(quizTitle, questions?.map(q => q.text).join(' '));
  if (specificImage) {
    return specificImage;
  }
  
  // Analyze quiz content to generate more specific images
  const quizKeywords = extractKeywords(quizTitle, questions?.map(q => q.text).join(' '));
  
  if (quizKeywords.length > 0) {
    const imageId = generateImageId(quizTitle, quizKeywords[0]);
    return `https://images.unsplash.com/${imageId}?w=800&h=400&fit=crop&q=80`;
  }
  
  return getCategoryFallbackImage(category, quizTitle);
};

// Re-export individual functions for backward compatibility
export { getSpecificContentImage } from './contentMatcher';
export { generateImageId, getRandomImageByHash } from './imageGenerator';
export { extractKeywords } from './keywordExtractor';
export { getCategoryFallbackImage } from './categoryImages';
