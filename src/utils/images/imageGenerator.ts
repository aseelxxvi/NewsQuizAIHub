
export const generateImageId = (title: string, keyword: string): string => {
  // Create a hash-like ID based on title and keyword for consistency
  const combined = `${title}-${keyword}`.toLowerCase();
  const hash = combined.split('').reduce((a, b) => {
    a = ((a << 5) - a) + b.charCodeAt(0);
    return a & a;
  }, 0);
  
  // Map to specific image IDs based on content
  const imageMap: { [key: string]: string } = {
    'artificial-intelligence': 'photo-1485827404703-89b55fcc595e',
    'blockchain-technology': 'photo-1639762681485-074b7f938ba0',
    'smartphone-technology': 'photo-1434494878577-86c23bcb06b9',
    'computer-programming': 'photo-1461749280684-dccba630e2f6',
    'robotics': 'photo-1485833077593-4278bba3f11f',
    'business-economics': 'photo-1498050108023-c5249f4df085',
    'stock-market': 'photo-1611974789855-9c2a0a7236a3',
    'finance-banking': 'photo-1560472354-b33ff0c44a43',
    'startup-business': 'photo-1552664730-d307ca884978',
    'space-astronomy': 'photo-1446776653964-20c1d3a81b06',
    'medical-research': 'photo-1576091160399-112ba8d25d1f',
    'climate-change': 'photo-1569163139394-de4e4f43e4e3',
    'dna-research': 'photo-1559757148-5c350d0d3c56',
    'football-soccer': 'photo-1574629810360-7efbbe195018',
    'basketball-sports': 'photo-1546519638-68e109498ffc',
    'tennis-sports': 'photo-1554068865-24cecd4e34b8',
    'olympic-games': 'photo-1461896836934-ffe607ba8211',
    'political-election': 'photo-1586335780312-7c2be91e2a7a',
    'world-conflict': 'photo-1451187580459-43490279c0fa',
    'international-relations': 'photo-1590736969955-71cc94901144',
    // Additional specific mappings for news articles
    'renewable-energy': 'photo-1466611653911-95081537e5b7',
    'quantum-computing': 'photo-1635070041078-e363dbe005cb',
    'electric-vehicle': 'photo-1560958089-b8a1929cea89',
    'virtual-reality': 'photo-1592478411213-6153e4ebc696'
  };

  return imageMap[keyword] || getRandomImageByHash(Math.abs(hash));
};

export const getRandomImageByHash = (hash: number): string => {
  const images = [
    'photo-1487058792275-0ad4aaf24ca7',
    'photo-1488590528505-98d2b5aba04b',
    'photo-1518770660439-4636190af475',
    'photo-1486312338219-ce68d2c6f44d',
    'photo-1581091226825-a6a2a5aee158',
    'photo-1485827404703-89b55fcc595e',
    'photo-1526374965328-7f61d4dc18c5',
    'photo-1531297484001-80022131f5a1',
    'photo-1605810230434-7631ac76ec81',
    'photo-1473091534298-04dcbce3278c'
  ];
  
  return images[hash % images.length];
};
