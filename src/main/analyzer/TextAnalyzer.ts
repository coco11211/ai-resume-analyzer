import * as natural from 'natural';

const tokenizer = new natural.WordTokenizer();
const TfIdf = natural.TfIdf;

export class TextAnalyzer {
  analyze(text: string): {
    statistics: {
      wordCount: number;
      sentenceCount: number;
      paragraphCount: number;
    };
  } {
    const words = tokenizer.tokenize(text) || [];
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const paragraphs = text.split(/\n\n+/).filter(p => p.trim().length > 0);

    return {
      statistics: {
        wordCount: words.length,
        sentenceCount: sentences.length,
        paragraphCount: paragraphs.length,
      },
    };
  }

  extractKeywords(text: string, maxKeywords: number = 20): { word: string; count: number }[] {
    const words = tokenizer.tokenize(text.toLowerCase()) || [];

    // Filter out common words and short words
    const stopwords = new Set([
      'the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
      'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'been',
      'be', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
      'could', 'should', 'may', 'might', 'can', 'this', 'that', 'these',
      'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'my', 'your',
      'his', 'her', 'its', 'our', 'their', 'me', 'him', 'us', 'them',
    ]);

    const wordCounts = new Map<string, number>();

    words.forEach(word => {
      if (word.length > 2 && !stopwords.has(word) && /^[a-z]+$/.test(word)) {
        wordCounts.set(word, (wordCounts.get(word) || 0) + 1);
      }
    });

    // Sort by count and return top keywords
    return Array.from(wordCounts.entries())
      .map(([word, count]) => ({ word, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, maxKeywords);
  }

  calculateReadability(text: string): { score: number; level: string } {
    const sentences = text.split(/[.!?]+/).filter(s => s.trim().length > 0);
    const words = tokenizer.tokenize(text) || [];
    const syllables = this.countSyllables(text);

    if (sentences.length === 0 || words.length === 0) {
      return { score: 0, level: 'Unknown' };
    }

    // Flesch Reading Ease Score
    const avgSentenceLength = words.length / sentences.length;
    const avgSyllablesPerWord = syllables / words.length;

    const score = 206.835 - 1.015 * avgSentenceLength - 84.6 * avgSyllablesPerWord;

    let level: string;
    if (score >= 90) level = 'Very Easy';
    else if (score >= 80) level = 'Easy';
    else if (score >= 70) level = 'Fairly Easy';
    else if (score >= 60) level = 'Standard';
    else if (score >= 50) level = 'Fairly Difficult';
    else if (score >= 30) level = 'Difficult';
    else level = 'Very Difficult';

    return {
      score: Math.max(0, Math.min(100, Math.round(score))),
      level,
    };
  }

  private countSyllables(text: string): number {
    const words = tokenizer.tokenize(text.toLowerCase()) || [];
    let totalSyllables = 0;

    words.forEach(word => {
      totalSyllables += this.countWordSyllables(word);
    });

    return totalSyllables;
  }

  private countWordSyllables(word: string): number {
    word = word.toLowerCase();
    if (word.length <= 3) return 1;

    word = word.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '');
    word = word.replace(/^y/, '');

    const matches = word.match(/[aeiouy]{1,2}/g);
    return matches ? matches.length : 1;
  }
}
