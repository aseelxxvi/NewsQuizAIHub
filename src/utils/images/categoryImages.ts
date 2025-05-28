
import { getSpecificContentImage } from './contentMatcher';

export const getCategoryFallbackImage = (category: string, title?: string): string => {
  // Check for specific content first
  if (title) {
    const specificImage = getSpecificContentImage(title);
    if (specificImage) {
      return specificImage;
    }
  }
  
  // Generate a hash from title for consistent image selection
  const hash = title ? title.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0) : 0;
  
  const categoryImages: { [key: string]: string[] } = {
    'technology': [
      'photo-1461749280684-dccba630e2f6',
      'photo-1488590528505-98d2b5aba04b',
      'photo-1518770660439-4636190af475',
      'photo-1486312338219-ce68d2c6f44d'
    ],
    'business': [
      'photo-1498050108023-c5249f4df085',
      'photo-1560472354-b33ff0c44a43',
      'photo-1552664730-d307ca884978',
      'photo-1586335780312-7c2be91e2a7a'
    ],
    'sports': [
      'photo-1574629810360-7efbbe195018',
      'photo-1546519638-68e109498ffc',
      'photo-1554068865-24cecd4e34b8',
      'photo-1461896836934-ffe607ba8211'
    ],
    'health': [
      'photo-1505576399279-565b52d4ac71',
      'photo-1576091160399-112ba8d25d1f',
      'photo-1559757148-5c350d0d3c56',
      'photo-1569163139394-de4e4f43e4e3'
    ],
    'science': [
      'photo-1507413245164-6160d8298b31',
      'photo-1446776653964-20c1d3a81b06',
      'photo-1569163139394-de4e4f43e4e3',
      'photo-1559757148-5c350d0d3c56'
    ],
    'world': [
      'photo-1451187580459-43490279c0fa',
      'photo-1590736969955-71cc94901144',
      'photo-1586335780312-7c2be91e2a7a',
      'photo-1611974789855-9c2a0a7236a3'
    ],
    'entertainment': [
      'photo-1603190287605-e6ade32fa852',
      'photo-1485833077593-4278bba3f11f',
      'photo-1473091534298-04dcbce3278c',
      'photo-1605810230434-7631ac76ec81'
    ]
  };
  
  const images = categoryImages[category.toLowerCase()] || categoryImages['technology'];
  const selectedImage = images[Math.abs(hash) % images.length];
  
  return `https://images.unsplash.com/${selectedImage}?w=800&h=400&fit=crop&q=80`;
};
