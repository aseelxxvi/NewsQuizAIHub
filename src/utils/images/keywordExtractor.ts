
export const extractKeywords = (title: string, content?: string): string[] => {
  const text = `${title} ${content || ''}`.toLowerCase();
  const keywords: string[] = [];
  
  // Technology keywords
  if (text.includes('ai') || text.includes('artificial intelligence')) keywords.push('artificial-intelligence');
  if (text.includes('blockchain') || text.includes('crypto')) keywords.push('blockchain-technology');
  if (text.includes('smartphone') || text.includes('mobile')) keywords.push('smartphone-technology');
  if (text.includes('computer') || text.includes('software')) keywords.push('computer-programming');
  if (text.includes('robot') || text.includes('automation')) keywords.push('robotics');
  if (text.includes('quantum') || text.includes('quantum computing')) keywords.push('quantum-computing');
  if (text.includes('virtual reality') || text.includes('vr')) keywords.push('virtual-reality');
  
  // Business keywords
  if (text.includes('economy') || text.includes('economic')) keywords.push('business-economics');
  if (text.includes('stock') || text.includes('market')) keywords.push('stock-market');
  if (text.includes('finance') || text.includes('banking')) keywords.push('finance-banking');
  if (text.includes('startup') || text.includes('entrepreneur')) keywords.push('startup-business');
  
  // Science keywords
  if (text.includes('space') || text.includes('astronomy')) keywords.push('space-astronomy');
  if (text.includes('medicine') || text.includes('health')) keywords.push('medical-research');
  if (text.includes('climate') || text.includes('environment')) keywords.push('climate-change');
  if (text.includes('dna') || text.includes('genetic')) keywords.push('dna-research');
  
  // Energy keywords
  if (text.includes('renewable') || text.includes('solar') || text.includes('wind energy')) keywords.push('renewable-energy');
  if (text.includes('electric vehicle') || text.includes('ev') || text.includes('tesla')) keywords.push('electric-vehicle');
  
  // Sports keywords
  if (text.includes('football') || text.includes('soccer')) keywords.push('football-soccer');
  if (text.includes('basketball')) keywords.push('basketball-sports');
  if (text.includes('tennis')) keywords.push('tennis-sports');
  if (text.includes('olympic') || text.includes('olympics')) keywords.push('olympic-games');
  
  // World events keywords
  if (text.includes('election') || text.includes('politics')) keywords.push('political-election');
  if (text.includes('war') || text.includes('conflict')) keywords.push('world-conflict');
  if (text.includes('treaty') || text.includes('agreement')) keywords.push('international-relations');
  
  return keywords;
};
