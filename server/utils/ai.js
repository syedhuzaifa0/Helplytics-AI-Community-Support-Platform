/**
 * Helplytics AI Utility
 * Simulates AI behavior for hackathon requirements using keyword and sentiment heuristics.
 */

const detectUrgency = (text) => {
  const urgentKeywords = ['asap', 'urgent', 'immediate', 'emergency', 'quickly', 'deadline', 'priority', 'dying', 'stuck'];
  const lowercaseText = text.toLowerCase();
  
  let score = 0;
  urgentKeywords.forEach(word => {
    if (lowercaseText.includes(word)) score += 2;
  });

  if (score > 4) return 'high';
  if (score > 1) return 'medium';
  return 'low';
};

const suggestCategory = (title, description) => {
  const categories = {
    'Coding': ['javascript', 'python', 'react', 'node', 'code', 'bug', 'error', 'programming', 'web'],
    'Academic': ['math', 'physics', 'thesis', 'study', 'exam', 'history', 'homework'],
    'Design': ['ui', 'ux', 'adobe', 'figma', 'logo', 'design', 'graphic', 'color'],
    'Lifestyle': ['health', 'travel', 'cooking', 'fitness', 'advice'],
    'Technical': ['hardware', 'pc', 'server', 'network', 'install', 'repair']
  };

  const combinedText = `${title} ${description}`.toLowerCase();
  
  for (const [category, keywords] of Object.entries(categories)) {
    if (keywords.some(keyword => combinedText.includes(keyword))) {
      return category;
    }
  }

  return 'General';
};

const suggestTags = (title, description) => {
  const content = `${title} ${description}`.toLowerCase();
  const commonWords = ['the', 'and', 'for', 'with', 'this', 'that'];
  
  // Extract words longer than 3 chars that aren't common
  const potentialTags = content.match(/\b\w{4,}\b/g) || [];
  const uniqueTags = [...new Set(potentialTags)]
    .filter(tag => !commonWords.includes(tag))
    .slice(0, 5);
    
  return uniqueTags;
};

module.exports = { detectUrgency, suggestCategory, suggestTags };
