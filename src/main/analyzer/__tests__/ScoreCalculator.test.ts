import { ScoreCalculator, ScoreInput } from '../ScoreCalculator';

describe('ScoreCalculator', () => {
  let calculator: ScoreCalculator;

  beforeEach(() => {
    calculator = new ScoreCalculator();
  });

  describe('calculate', () => {
    it('should calculate an excellent score for a strong resume', () => {
      const input: ScoreInput = {
        skills: {
          technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST', 'CI/CD', 'Git'],
          soft: ['Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Critical Thinking', 'Time Management', 'Adaptability', 'Mentoring'],
          languages: ['JavaScript', 'TypeScript', 'Python'],
        },
        experience: {
          years: 8,
          roles: ['Senior Software Engineer', 'Tech Lead', 'Software Engineer'],
        },
        education: {
          degrees: ['Bachelor of Science in Computer Science', 'Master of Science in Software Engineering'],
          institutions: ['MIT', 'Stanford University'],
        },
        readability: {
          score: 65,
          level: 'Standard',
        },
        atsScore: 95,
        statistics: {
          wordCount: 600,
          sentenceCount: 50,
          paragraphCount: 8,
        },
      };

      const result = calculator.calculate(input);

      expect(result.overallScore).toBeGreaterThanOrEqual(85);
      expect(result.category).toBe('Excellent');
      expect(result.strengths).toBeDefined();
      expect(result.weaknesses).toBeDefined();
      expect(result.suggestions).toBeDefined();
    });

    it('should calculate a poor score for a weak resume', () => {
      const input: ScoreInput = {
        skills: {
          technical: ['JavaScript'],
          soft: ['Communication'],
          languages: ['JavaScript'],
        },
        experience: {
          years: 0,
          roles: [],
        },
        education: {
          degrees: [],
          institutions: [],
        },
        readability: {
          score: 30,
          level: 'Difficult',
        },
        atsScore: 45,
        statistics: {
          wordCount: 150,
          sentenceCount: 10,
          paragraphCount: 2,
        },
      };

      const result = calculator.calculate(input);

      expect(result.overallScore).toBeLessThan(60);
      expect(result.category).toMatch(/Poor|Needs Improvement|Fair/);
      expect(result.weaknesses.length).toBeGreaterThan(0);
      expect(result.suggestions.length).toBeGreaterThan(0);
    });

    it('should identify strengths correctly', () => {
      const input: ScoreInput = {
        skills: {
          technical: ['JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'AWS', 'Docker', 'Kubernetes', 'PostgreSQL', 'MongoDB', 'Redis', 'GraphQL', 'REST', 'CI/CD', 'Git'],
          soft: ['Leadership', 'Communication', 'Teamwork', 'Problem Solving', 'Critical Thinking', 'Time Management'],
          languages: ['JavaScript', 'TypeScript', 'Python'],
        },
        experience: {
          years: 10,
          roles: ['Senior Software Engineer', 'Tech Lead'],
        },
        education: {
          degrees: ['Bachelor of Science', 'Master of Science'],
          institutions: ['University A', 'University B'],
        },
        readability: {
          score: 65,
          level: 'Standard',
        },
        atsScore: 90,
        statistics: {
          wordCount: 650,
          sentenceCount: 55,
          paragraphCount: 10,
        },
      };

      const result = calculator.calculate(input);

      expect(result.strengths.length).toBeGreaterThan(0);
      expect(result.strengths.some(s => s.includes('skill'))).toBe(true);
    });

    it('should provide relevant suggestions', () => {
      const input: ScoreInput = {
        skills: {
          technical: ['JavaScript'],
          soft: ['Communication'],
          languages: ['JavaScript'],
        },
        experience: {
          years: 2,
          roles: ['Developer'],
        },
        education: {
          degrees: ['Bachelor'],
          institutions: ['University'],
        },
        readability: {
          score: 85,
          level: 'Easy',
        },
        atsScore: 70,
        statistics: {
          wordCount: 300,
          sentenceCount: 25,
          paragraphCount: 5,
        },
      };

      const result = calculator.calculate(input);

      expect(result.suggestions.length).toBeGreaterThan(0);
      expect(result.suggestions.some(s => s.includes('skill'))).toBe(true);
    });
  });

  describe('edge cases', () => {
    it('should handle zero values gracefully', () => {
      const input: ScoreInput = {
        skills: {
          technical: [],
          soft: [],
          languages: [],
        },
        experience: {
          years: 0,
          roles: [],
        },
        education: {
          degrees: [],
          institutions: [],
        },
        readability: {
          score: 0,
          level: 'Unknown',
        },
        atsScore: 0,
        statistics: {
          wordCount: 0,
          sentenceCount: 0,
          paragraphCount: 0,
        },
      };

      const result = calculator.calculate(input);

      expect(result.overallScore).toBeGreaterThanOrEqual(0);
      expect(result.overallScore).toBeLessThanOrEqual(100);
      expect(result.category).toBeDefined();
    });

    it('should cap scores at 100', () => {
      const input: ScoreInput = {
        skills: {
          technical: Array(50).fill('Skill'),
          soft: Array(20).fill('Soft Skill'),
          languages: Array(10).fill('Language'),
        },
        experience: {
          years: 20,
          roles: Array(10).fill('Role'),
        },
        education: {
          degrees: Array(5).fill('Degree'),
          institutions: Array(5).fill('Institution'),
        },
        readability: {
          score: 65,
          level: 'Standard',
        },
        atsScore: 100,
        statistics: {
          wordCount: 650,
          sentenceCount: 55,
          paragraphCount: 10,
        },
      };

      const result = calculator.calculate(input);

      expect(result.overallScore).toBeLessThanOrEqual(100);
    });
  });
});
