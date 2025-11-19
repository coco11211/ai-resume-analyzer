export interface ScoreInput {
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
  readability: {
    score: number;
    level: string;
  };
  atsScore: number;
  statistics: {
    wordCount: number;
    sentenceCount: number;
    paragraphCount: number;
  };
}

export interface ScoreResult {
  overallScore: number;
  category: string;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

export class ScoreCalculator {
  calculate(input: ScoreInput): ScoreResult {
    const scores = {
      skills: this.calculateSkillsScore(input.skills),
      experience: this.calculateExperienceScore(input.experience),
      education: this.calculateEducationScore(input.education),
      readability: this.calculateReadabilityScore(input.readability),
      ats: input.atsScore,
      content: this.calculateContentScore(input.statistics),
    };

    // Weighted average
    const weights = {
      skills: 0.25,
      experience: 0.25,
      education: 0.15,
      readability: 0.10,
      ats: 0.15,
      content: 0.10,
    };

    const overallScore = Math.round(
      scores.skills * weights.skills +
      scores.experience * weights.experience +
      scores.education * weights.education +
      scores.readability * weights.readability +
      scores.ats * weights.ats +
      scores.content * weights.content
    );

    const category = this.determineCategory(overallScore);
    const strengths = this.identifyStrengths(scores, input);
    const weaknesses = this.identifyWeaknesses(scores, input);
    const suggestions = this.generateSuggestions(scores, input);

    return {
      overallScore,
      category,
      strengths,
      weaknesses,
      suggestions,
    };
  }

  private calculateSkillsScore(skills: { technical: string[]; soft: string[]; languages: string[] }): number {
    let score = 0;

    // Technical skills (up to 50 points)
    const techCount = skills.technical.length;
    if (techCount >= 15) score += 50;
    else if (techCount >= 10) score += 40;
    else if (techCount >= 7) score += 30;
    else if (techCount >= 5) score += 20;
    else if (techCount >= 3) score += 10;

    // Soft skills (up to 25 points)
    const softCount = skills.soft.length;
    if (softCount >= 8) score += 25;
    else if (softCount >= 6) score += 20;
    else if (softCount >= 4) score += 15;
    else if (softCount >= 2) score += 10;

    // Programming languages (up to 25 points)
    const langCount = skills.languages.length;
    if (langCount >= 5) score += 25;
    else if (langCount >= 3) score += 20;
    else if (langCount >= 2) score += 15;
    else if (langCount >= 1) score += 10;

    return Math.min(100, score);
  }

  private calculateExperienceScore(experience: { years: number; roles: string[] }): number {
    let score = 0;

    // Years of experience (up to 60 points)
    if (experience.years >= 10) score += 60;
    else if (experience.years >= 7) score += 50;
    else if (experience.years >= 5) score += 40;
    else if (experience.years >= 3) score += 30;
    else if (experience.years >= 1) score += 20;
    else if (experience.years > 0) score += 10;

    // Number of roles (up to 40 points)
    const roleCount = experience.roles.length;
    if (roleCount >= 5) score += 40;
    else if (roleCount >= 3) score += 30;
    else if (roleCount >= 2) score += 20;
    else if (roleCount >= 1) score += 10;

    return Math.min(100, score);
  }

  private calculateEducationScore(education: { degrees: string[]; institutions: string[] }): number {
    let score = 50; // Base score

    // Degrees (up to 30 points)
    const degreeCount = education.degrees.length;
    if (degreeCount >= 2) score += 30;
    else if (degreeCount >= 1) score += 20;

    // Institutions (up to 20 points)
    if (education.institutions.length >= 2) score += 20;
    else if (education.institutions.length >= 1) score += 10;

    return Math.min(100, score);
  }

  private calculateReadabilityScore(readability: { score: number; level: string }): number {
    // Optimal readability for professional documents is 60-70
    const score = readability.score;
    if (score >= 60 && score <= 70) return 100;
    if (score >= 50 && score <= 80) return 85;
    if (score >= 40 && score <= 90) return 70;
    return 50;
  }

  private calculateContentScore(statistics: { wordCount: number; sentenceCount: number; paragraphCount: number }): number {
    let score = 0;

    // Word count (up to 50 points)
    const wordCount = statistics.wordCount;
    if (wordCount >= 400 && wordCount <= 800) score += 50;
    else if (wordCount >= 300 && wordCount <= 1000) score += 40;
    else if (wordCount >= 200 && wordCount <= 1200) score += 30;
    else if (wordCount >= 100) score += 20;

    // Paragraph count (up to 50 points)
    const paraCount = statistics.paragraphCount;
    if (paraCount >= 5 && paraCount <= 15) score += 50;
    else if (paraCount >= 3 && paraCount <= 20) score += 40;
    else if (paraCount >= 2) score += 30;

    return Math.min(100, score);
  }

  private determineCategory(score: number): string {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Very Good';
    if (score >= 70) return 'Good';
    if (score >= 60) return 'Fair';
    if (score >= 50) return 'Needs Improvement';
    return 'Poor';
  }

  private identifyStrengths(scores: any, input: ScoreInput): string[] {
    const strengths: string[] = [];

    if (scores.skills >= 80) {
      strengths.push(`Strong skill set with ${input.skills.technical.length} technical skills`);
    }

    if (scores.experience >= 80) {
      strengths.push(`Solid experience with ${input.experience.years} years in the field`);
    }

    if (scores.ats >= 85) {
      strengths.push('Well-formatted for Applicant Tracking Systems');
    }

    if (input.readability.score >= 60 && input.readability.score <= 70) {
      strengths.push('Excellent readability and clarity');
    }

    if (input.education.degrees.length >= 2) {
      strengths.push('Strong educational background');
    }

    if (input.skills.soft.length >= 5) {
      strengths.push('Good balance of technical and soft skills');
    }

    if (strengths.length === 0) {
      strengths.push('Resume provides basic information');
    }

    return strengths;
  }

  private identifyWeaknesses(scores: any, input: ScoreInput): string[] {
    const weaknesses: string[] = [];

    if (scores.skills < 60) {
      weaknesses.push('Limited skills listed - add more relevant technical skills');
    }

    if (scores.experience < 60) {
      weaknesses.push('Limited work experience mentioned');
    }

    if (scores.ats < 70) {
      weaknesses.push('Resume may not parse well in ATS systems');
    }

    if (input.statistics.wordCount < 300) {
      weaknesses.push('Resume is too brief - add more details');
    }

    if (input.statistics.wordCount > 1000) {
      weaknesses.push('Resume is too long - be more concise');
    }

    if (input.skills.soft.length < 3) {
      weaknesses.push('Few soft skills mentioned');
    }

    return weaknesses;
  }

  private generateSuggestions(scores: any, input: ScoreInput): string[] {
    const suggestions: string[] = [];

    if (input.skills.technical.length < 10) {
      suggestions.push('Add more technical skills relevant to your target role');
    }

    if (input.skills.soft.length < 5) {
      suggestions.push('Include more soft skills like leadership, communication, and teamwork');
    }

    if (scores.ats < 80) {
      suggestions.push('Use standard section headers like "Experience", "Education", and "Skills"');
      suggestions.push('Avoid special characters and unusual formatting');
    }

    if (input.statistics.wordCount < 400) {
      suggestions.push('Expand your work experience with specific achievements and metrics');
    }

    if (input.experience.roles.length === 0) {
      suggestions.push('Clearly list your job titles and roles');
    }

    if (!input.education.degrees || input.education.degrees.length === 0) {
      suggestions.push('Add your educational qualifications');
    }

    if (input.readability.score < 50) {
      suggestions.push('Simplify complex sentences for better readability');
    }

    if (input.readability.score > 80) {
      suggestions.push('Use more professional language and industry terminology');
    }

    suggestions.push('Quantify achievements with numbers and percentages when possible');
    suggestions.push('Tailor your resume to match job descriptions');

    return suggestions.slice(0, 8);
  }
}
