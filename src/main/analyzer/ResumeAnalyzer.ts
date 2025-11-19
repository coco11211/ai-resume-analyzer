import * as fs from 'fs';
import * as path from 'path';
import { DocumentParser } from './DocumentParser';
import { TextAnalyzer } from './TextAnalyzer';
import { SkillExtractor } from './SkillExtractor';
import { ScoreCalculator } from './ScoreCalculator';
import { DatabaseManager } from '../database/DatabaseManager';
import { Logger } from '../utils/Logger';

const logger = new Logger('ResumeAnalyzer');

export interface AnalysisResult {
  id?: number;
  fileName: string;
  filePath: string;
  score: number;
  category: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  skills: {
    technical: string[];
    soft: string[];
    languages: string[];
  };
  experience: {
    years: number;
    roles: string[];
  };
  education: {
    degrees: string[];
    institutions: string[];
  };
  contact: {
    email?: string;
    phone?: string;
    linkedin?: string;
    github?: string;
  };
  keywords: {
    word: string;
    count: number;
  }[];
  statistics: {
    wordCount: number;
    sentenceCount: number;
    paragraphCount: number;
  };
  readability: {
    score: number;
    level: string;
  };
  atsScore: number;
  atsIssues: string[];
}

export class ResumeAnalyzer {
  private documentParser: DocumentParser;
  private textAnalyzer: TextAnalyzer;
  private skillExtractor: SkillExtractor;
  private scoreCalculator: ScoreCalculator;
  private database: DatabaseManager;

  constructor(database: DatabaseManager) {
    this.documentParser = new DocumentParser();
    this.textAnalyzer = new TextAnalyzer();
    this.skillExtractor = new SkillExtractor();
    this.scoreCalculator = new ScoreCalculator();
    this.database = database;
  }

  async analyzeResume(filePath: string): Promise<AnalysisResult> {
    try {
      logger.info(`Starting analysis of: ${filePath}`);

      // Parse the document
      const text = await this.documentParser.parse(filePath);
      logger.info(`Document parsed, text length: ${text.length}`);

      // Extract skills
      const skills = this.skillExtractor.extract(text);

      // Analyze text
      const textAnalysis = this.textAnalyzer.analyze(text);

      // Extract experience
      const experience = this.extractExperience(text);

      // Extract education
      const education = this.extractEducation(text);

      // Extract contact information
      const contact = this.extractContactInfo(text);

      // Get keywords
      const keywords = this.textAnalyzer.extractKeywords(text, 20);

      // Calculate readability
      const readability = this.textAnalyzer.calculateReadability(text);

      // Calculate ATS score and issues
      const { atsScore, atsIssues } = this.calculateATSScore(text, skills);

      // Calculate overall score
      const scoreData = this.scoreCalculator.calculate({
        skills,
        experience,
        education,
        readability,
        atsScore,
        statistics: textAnalysis.statistics,
      });

      const result: AnalysisResult = {
        fileName: path.basename(filePath),
        filePath,
        score: scoreData.overallScore,
        category: scoreData.category,
        strengths: scoreData.strengths,
        weaknesses: scoreData.weaknesses,
        suggestions: scoreData.suggestions,
        skills,
        experience,
        education,
        contact,
        keywords,
        statistics: textAnalysis.statistics,
        readability,
        atsScore,
        atsIssues,
      };

      // Save to database
      const id = await this.database.saveAnalysis(
        result.fileName,
        result.filePath,
        result.score,
        result.category,
        result
      );

      result.id = id;

      logger.info(`Analysis completed with score: ${result.score}`);
      return result;
    } catch (error) {
      logger.error('Analysis failed', error);
      throw error;
    }
  }

  private extractExperience(text: string): { years: number; roles: string[] } {
    const roles: string[] = [];

    // Common job titles patterns
    const titlePatterns = [
      /(?:Senior|Junior|Lead|Principal|Staff)?\s*(?:Software|Backend|Frontend|Full[- ]?Stack|DevOps|Data|ML|AI)?\s*(?:Engineer|Developer|Architect|Scientist|Analyst)/gi,
      /(?:Product|Project|Program|Engineering)\s*Manager/gi,
      /(?:CTO|CEO|VP|Director)\s*(?:of\s*\w+)?/gi,
    ];

    titlePatterns.forEach(pattern => {
      const matches = text.match(pattern);
      if (matches) {
        matches.forEach(match => {
          if (!roles.includes(match.trim())) {
            roles.push(match.trim());
          }
        });
      }
    });

    // Extract years of experience
    let years = 0;
    const yearPatterns = [
      /(\d+)\+?\s*(?:years?|yrs?)\s*(?:of\s*)?experience/gi,
      /experience.*?(\d+)\+?\s*(?:years?|yrs?)/gi,
    ];

    for (const pattern of yearPatterns) {
      const match = text.match(pattern);
      if (match) {
        const nums = match[0].match(/\d+/);
        if (nums) {
          years = Math.max(years, parseInt(nums[0]));
        }
      }
    }

    // Estimate from date ranges if not explicitly stated
    if (years === 0) {
      const datePattern = /(?:20\d{2}|19\d{2})\s*[-–—]\s*(?:20\d{2}|19\d{2}|Present|Current)/gi;
      const dateMatches = text.match(datePattern);
      if (dateMatches) {
        let totalMonths = 0;
        dateMatches.forEach(match => {
          const years = match.match(/(?:20\d{2}|19\d{2})/g);
          if (years && years.length >= 1) {
            const start = parseInt(years[0]);
            const end = years[1] ? parseInt(years[1]) : new Date().getFullYear();
            totalMonths += (end - start) * 12;
          }
        });
        years = Math.floor(totalMonths / 12);
      }
    }

    return { years, roles: roles.slice(0, 10) };
  }

  private extractEducation(text: string): { degrees: string[]; institutions: string[] } {
    const degrees: string[] = [];
    const institutions: string[] = [];

    // Degree patterns
    const degreePatterns = [
      /(?:Bachelor|Master|PhD|Doctorate|Associate|B\.S\.|M\.S\.|B\.A\.|M\.A\.|MBA)(?:\s*(?:of|in|degree))?\s*(?:Science|Arts|Engineering|Business|Computer\s*Science|Information\s*Technology)?/gi,
    ];

    degreePatterns.forEach(pattern => {
      const matches = text.match(pattern);
      if (matches) {
        matches.forEach(match => {
          if (!degrees.includes(match.trim())) {
            degrees.push(match.trim());
          }
        });
      }
    });

    // Institution patterns (simplified - looks for University, College, Institute)
    const instPattern = /(?:University|College|Institute|School)\s*(?:of\s*)?[\w\s&]+/gi;
    const instMatches = text.match(instPattern);
    if (instMatches) {
      instMatches.forEach(match => {
        const cleaned = match.trim().split('\n')[0];
        if (cleaned.length < 100 && !institutions.includes(cleaned)) {
          institutions.push(cleaned);
        }
      });
    }

    return {
      degrees: degrees.slice(0, 5),
      institutions: institutions.slice(0, 5),
    };
  }

  private extractContactInfo(text: string): any {
    const contact: any = {};

    // Email
    const emailMatch = text.match(/[\w\.-]+@[\w\.-]+\.\w+/);
    if (emailMatch) {
      contact.email = emailMatch[0];
    }

    // Phone
    const phoneMatch = text.match(/(?:\+\d{1,3}\s?)?(?:\(\d{3}\)|\d{3})[\s\.-]?\d{3}[\s\.-]?\d{4}/);
    if (phoneMatch) {
      contact.phone = phoneMatch[0];
    }

    // LinkedIn
    const linkedinMatch = text.match(/linkedin\.com\/in\/[\w-]+/i);
    if (linkedinMatch) {
      contact.linkedin = linkedinMatch[0];
    }

    // GitHub
    const githubMatch = text.match(/github\.com\/[\w-]+/i);
    if (githubMatch) {
      contact.github = githubMatch[0];
    }

    return contact;
  }

  private calculateATSScore(text: string, skills: any): { atsScore: number; atsIssues: string[] } {
    const issues: string[] = [];
    let score = 100;

    // Check for contact information
    if (!text.match(/[\w\.-]+@[\w\.-]+\.\w+/)) {
      issues.push('Missing email address');
      score -= 10;
    }

    if (!text.match(/(?:\+\d{1,3}\s?)?(?:\(\d{3}\)|\d{3})[\s\.-]?\d{3}[\s\.-]?\d{4}/)) {
      issues.push('Missing phone number');
      score -= 5;
    }

    // Check for headers/sections
    const hasSections = /(?:experience|education|skills|summary|projects)/gi.test(text);
    if (!hasSections) {
      issues.push('Missing clear section headers (Experience, Education, Skills)');
      score -= 15;
    }

    // Check skills count
    const totalSkills = skills.technical.length + skills.soft.length;
    if (totalSkills < 5) {
      issues.push('Too few skills listed (recommended: 10-15)');
      score -= 10;
    } else if (totalSkills > 30) {
      issues.push('Too many skills listed (may appear unfocused)');
      score -= 5;
    }

    // Check for special characters that might confuse ATS
    if (/[※•●○◆◇★☆]/.test(text)) {
      issues.push('Contains special characters that may not parse well in ATS');
      score -= 5;
    }

    // Check word count
    const wordCount = text.split(/\s+/).length;
    if (wordCount < 200) {
      issues.push('Resume is too short (recommended: 400-800 words)');
      score -= 15;
    } else if (wordCount > 1000) {
      issues.push('Resume is too long (recommended: 400-800 words)');
      score -= 10;
    }

    return {
      atsScore: Math.max(0, Math.min(100, score)),
      atsIssues: issues,
    };
  }
}
