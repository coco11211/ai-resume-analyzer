export class SkillExtractor {
  private technicalSkills = new Set([
    // Programming Languages
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'go', 'rust',
    'php', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'shell', 'bash',
    // Web Technologies
    'html', 'css', 'react', 'angular', 'vue', 'svelte', 'next.js', 'nuxt', 'gatsby',
    'node.js', 'express', 'fastify', 'django', 'flask', 'spring', 'asp.net',
    // Databases
    'sql', 'mysql', 'postgresql', 'mongodb', 'redis', 'elasticsearch', 'cassandra',
    'dynamodb', 'oracle', 'sqlite', 'mariadb', 'couchdb', 'neo4j',
    // Cloud & DevOps
    'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'terraform', 'ansible',
    'jenkins', 'gitlab', 'github', 'circleci', 'travis', 'helm', 'argo',
    // Data & AI/ML
    'tensorflow', 'pytorch', 'keras', 'scikit-learn', 'pandas', 'numpy',
    'spark', 'hadoop', 'airflow', 'kafka', 'machine learning', 'deep learning',
    'nlp', 'computer vision', 'data science', 'big data', 'etl',
    // Tools & Others
    'git', 'jira', 'confluence', 'figma', 'sketch', 'photoshop', 'illustrator',
    'vs code', 'intellij', 'eclipse', 'postman', 'swagger', 'graphql', 'rest',
    'api', 'microservices', 'agile', 'scrum', 'kanban', 'ci/cd', 'tdd', 'bdd',
    // Mobile
    'ios', 'android', 'react native', 'flutter', 'xamarin', 'ionic',
    // Testing
    'jest', 'mocha', 'chai', 'pytest', 'junit', 'selenium', 'cypress', 'playwright',
    // Security
    'oauth', 'jwt', 'ssl', 'tls', 'encryption', 'penetration testing', 'security',
  ]);

  private softSkills = new Set([
    'leadership', 'communication', 'teamwork', 'problem solving', 'critical thinking',
    'creativity', 'adaptability', 'time management', 'collaboration', 'analytical',
    'interpersonal', 'organizational', 'presentation', 'negotiation', 'mentoring',
    'project management', 'strategic thinking', 'decision making', 'conflict resolution',
    'emotional intelligence', 'public speaking', 'customer service', 'attention to detail',
  ]);

  private programmingLanguages = new Set([
    'javascript', 'typescript', 'python', 'java', 'c++', 'c#', 'ruby', 'go', 'rust',
    'php', 'swift', 'kotlin', 'scala', 'r', 'matlab', 'perl', 'shell', 'bash',
    'c', 'objective-c', 'dart', 'elixir', 'haskell', 'lua', 'groovy', 'coffeescript',
  ]);

  extract(text: string): {
    technical: string[];
    soft: string[];
    languages: string[];
  } {
    const lowerText = text.toLowerCase();
    const technical: string[] = [];
    const soft: string[] = [];
    const languages: string[] = [];

    // Extract technical skills
    this.technicalSkills.forEach(skill => {
      const regex = new RegExp(`\\b${this.escapeRegex(skill)}\\b`, 'i');
      if (regex.test(lowerText)) {
        const properCase = this.toProperCase(skill);
        if (!technical.includes(properCase)) {
          technical.push(properCase);
        }

        // Check if it's a programming language
        if (this.programmingLanguages.has(skill) && !languages.includes(properCase)) {
          languages.push(properCase);
        }
      }
    });

    // Extract soft skills
    this.softSkills.forEach(skill => {
      const regex = new RegExp(`\\b${this.escapeRegex(skill)}\\b`, 'i');
      if (regex.test(lowerText)) {
        const properCase = this.toProperCase(skill);
        if (!soft.includes(properCase)) {
          soft.push(properCase);
        }
      }
    });

    return {
      technical: technical.sort(),
      soft: soft.sort(),
      languages: languages.sort(),
    };
  }

  private escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  }

  private toProperCase(str: string): string {
    // Handle special cases
    const specialCases: { [key: string]: string } = {
      'html': 'HTML',
      'css': 'CSS',
      'sql': 'SQL',
      'api': 'API',
      'rest': 'REST',
      'aws': 'AWS',
      'gcp': 'GCP',
      'nlp': 'NLP',
      'etl': 'ETL',
      'ci/cd': 'CI/CD',
      'tdd': 'TDD',
      'bdd': 'BDD',
      'ios': 'iOS',
      'oauth': 'OAuth',
      'jwt': 'JWT',
      'ssl': 'SSL',
      'tls': 'TLS',
      'vs code': 'VS Code',
      'node.js': 'Node.js',
      'next.js': 'Next.js',
      'vue': 'Vue.js',
      'asp.net': 'ASP.NET',
      'c++': 'C++',
      'c#': 'C#',
    };

    if (specialCases[str.toLowerCase()]) {
      return specialCases[str.toLowerCase()];
    }

    return str.split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(' ');
  }
}
