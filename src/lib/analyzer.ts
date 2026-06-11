export interface TextStats {
  characters: number;
  charactersNoSpace: number;
  words: number;
  chineseChars: number;
  englishWords: number;
  numbers: number;
  lines: number;
  paragraphs: number;
  sentences: number;
  readingTime: number;
  speakingTime: number;
}

export function analyzeText(text: string): TextStats {
  if (!text.trim()) {
    return {
      characters: 0, charactersNoSpace: 0, words: 0,
      chineseChars: 0, englishWords: 0, numbers: 0,
      lines: 0, paragraphs: 0, sentences: 0,
      readingTime: 0, speakingTime: 0,
    };
  }

  const characters = text.length;
  const charactersNoSpace = text.replace(/\s/g, '').length;
  const lines = text.split('\n').length;
  const paragraphs = text.split(/\n\s*\n/).filter(p => p.trim()).length || 1;

  // Count Chinese characters
  const chineseChars = (text.match(/[\u4e00-\u9fa5]/g) || []).length;

  // Count English words
  const englishWords = (text.match(/[a-zA-Z]+/g) || []).length;

  // Count numbers
  const numbers = (text.match(/\d+/g) || []).length;

  // Total words
  const words = chineseChars + englishWords + numbers;

  // Count sentences
  const sentences = (text.match(/[.!?\u3002\uff01\uff1f]+/g) || []).length || 1;

  // Reading time: ~400 Chinese chars/min or ~200 English words/min
  const readingTime = Math.ceil((chineseChars / 400) + (englishWords / 200));

  // Speaking time: ~250 Chinese chars/min or ~150 English words/min
  const speakingTime = Math.ceil((chineseChars / 250) + (englishWords / 150));

  return {
    characters, charactersNoSpace, words,
    chineseChars, englishWords, numbers,
    lines, paragraphs, sentences,
    readingTime, speakingTime,
  };
}
