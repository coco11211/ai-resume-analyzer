# Contributing to AI Resume Analyzer

Thank you for your interest in contributing to AI Resume Analyzer! This document provides guidelines and instructions for contributing to the project.

## Table of Contents

1. [Code of Conduct](#code-of-conduct)
2. [Getting Started](#getting-started)
3. [Development Setup](#development-setup)
4. [How to Contribute](#how-to-contribute)
5. [Coding Standards](#coding-standards)
6. [Testing](#testing)
7. [Pull Request Process](#pull-request-process)
8. [Reporting Bugs](#reporting-bugs)
9. [Suggesting Features](#suggesting-features)

## Code of Conduct

This project adheres to a code of conduct that all contributors are expected to follow:

- Be respectful and inclusive
- Welcome newcomers and help them get started
- Focus on constructive criticism
- Accept responsibility and apologize for mistakes
- Learn from the experience and move forward

## Getting Started

Before contributing, please:

1. Read the [README.md](README.md) to understand the project
2. Review the [User Guide](docs/USER_GUIDE.md) to understand features
3. Check existing [issues](https://github.com/coco11211/ai-resume-analyzer/issues)
4. Look at the [project board](https://github.com/coco11211/ai-resume-analyzer/projects) for planned work

## Development Setup

### Prerequisites

- Node.js 18+ (LTS version)
- npm or yarn
- Git
- Code editor (VS Code recommended)
- Windows 11 (for testing Windows builds)

### Initial Setup

1. Fork the repository
2. Clone your fork:
   ```bash
   git clone https://github.com/YOUR_USERNAME/ai-resume-analyzer.git
   cd ai-resume-analyzer
   ```

3. Add upstream remote:
   ```bash
   git remote add upstream https://github.com/coco11211/ai-resume-analyzer.git
   ```

4. Install dependencies:
   ```bash
   npm install
   ```

5. Start development server:
   ```bash
   npm run dev
   ```

### Development Workflow

1. Create a feature branch:
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes
3. Test your changes:
   ```bash
   npm test
   npm run type-check
   npm run lint
   ```

4. Commit your changes (see commit guidelines below)
5. Push to your fork
6. Create a pull request

## How to Contribute

### Types of Contributions

We welcome various types of contributions:

- **Code**: Bug fixes, new features, performance improvements
- **Documentation**: Improving README, user guides, code comments
- **Design**: UI/UX improvements, icons, graphics
- **Testing**: Writing tests, reporting bugs, testing on different systems
- **Ideas**: Feature suggestions, architecture proposals

### Finding Issues to Work On

Look for issues labeled:
- `good first issue` - Great for newcomers
- `help wanted` - We need help with these
- `bug` - Something isn't working
- `enhancement` - New feature or request
- `documentation` - Improvements to documentation

## Coding Standards

### TypeScript/JavaScript

- Use TypeScript for all new code
- Follow existing code style
- Use meaningful variable and function names
- Add JSDoc comments for public APIs
- Prefer `const` over `let`, avoid `var`
- Use async/await over promises when possible

### React

- Use functional components with hooks
- Keep components small and focused
- Extract reusable logic into custom hooks
- Use TypeScript interfaces for props
- Follow React best practices

### File Structure

```
src/
├── main/           # Electron main process
│   ├── analyzer/   # Analysis logic
│   ├── database/   # Database code
│   └── utils/      # Utilities
└── renderer/       # React frontend
    ├── components/ # React components
    ├── styles/     # CSS files
    └── types/      # TypeScript types
```

### Code Formatting

- Use 2 spaces for indentation
- Max line length: 100 characters
- Use single quotes for strings
- Add trailing commas in multi-line objects/arrays
- Run `npm run lint` before committing

### Naming Conventions

- **Files**: PascalCase for components/classes, camelCase for utilities
- **Functions**: camelCase (e.g., `analyzeResume`)
- **Classes**: PascalCase (e.g., `ResumeAnalyzer`)
- **Constants**: UPPER_SNAKE_CASE (e.g., `MAX_FILE_SIZE`)
- **Interfaces**: PascalCase with `I` prefix optional (e.g., `AnalysisResult`)

## Testing

### Writing Tests

- Place test files next to the code they test
- Use descriptive test names
- Follow AAA pattern: Arrange, Act, Assert
- Aim for >80% code coverage
- Test edge cases and error conditions

### Test Structure

```typescript
describe('FeatureName', () => {
  describe('methodName', () => {
    it('should do something specific', () => {
      // Arrange
      const input = setupTestData();

      // Act
      const result = functionUnderTest(input);

      // Assert
      expect(result).toBe(expectedValue);
    });
  });
});
```

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run with coverage
npm test -- --coverage
```

## Pull Request Process

### Before Submitting

1. **Update from upstream**:
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Run all checks**:
   ```bash
   npm run type-check
   npm run lint
   npm test
   ```

3. **Test the build**:
   ```bash
   npm run build
   ```

4. **Update documentation** if needed

### PR Guidelines

- **Title**: Clear, concise description (e.g., "Add PDF parsing support")
- **Description**: Explain what and why, not just how
- **Link issues**: Reference related issues (e.g., "Fixes #123")
- **Screenshots**: Include for UI changes
- **Breaking changes**: Clearly document any breaking changes

### PR Template

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Bug fix
- [ ] New feature
- [ ] Breaking change
- [ ] Documentation update

## Testing
How was this tested?

## Checklist
- [ ] Code follows project style
- [ ] Tests added/updated
- [ ] Documentation updated
- [ ] All tests pass
- [ ] No new warnings
```

### Review Process

1. Automated checks must pass (linting, tests, build)
2. At least one maintainer review required
3. Address review feedback
4. Maintainer will merge when approved

## Reporting Bugs

### Before Reporting

1. Check if the bug has already been reported
2. Try to reproduce on the latest version
3. Collect relevant information

### Bug Report Template

```markdown
**Describe the bug**
Clear description of what the bug is

**To Reproduce**
Steps to reproduce:
1. Go to '...'
2. Click on '...'
3. See error

**Expected behavior**
What you expected to happen

**Screenshots**
If applicable, add screenshots

**Environment:**
- OS: [e.g., Windows 11]
- App Version: [e.g., 1.0.0]
- Node Version: [e.g., 18.17.0]

**Additional context**
Any other relevant information
```

## Suggesting Features

### Feature Request Template

```markdown
**Problem Statement**
Describe the problem this feature would solve

**Proposed Solution**
Describe your proposed solution

**Alternatives Considered**
Describe alternative solutions you've considered

**Additional Context**
Mockups, examples, or additional information
```

### Feature Discussion

1. Open an issue with the feature request
2. Discuss with maintainers and community
3. If approved, create implementation plan
4. Submit PR following contribution guidelines

## Development Tips

### Debugging

- Use Chrome DevTools for renderer process
- Use VS Code debugger for main process
- Check logs in `%APPDATA%/ai-resume-analyzer/logs/`

### Common Tasks

**Add a new skill category:**
1. Update `SkillExtractor.ts`
2. Add skills to appropriate Set
3. Update UI to display new category
4. Add tests

**Improve scoring algorithm:**
1. Modify `ScoreCalculator.ts`
2. Update documentation
3. Add/update tests
4. Consider backward compatibility

**Add new file format:**
1. Create parser in `DocumentParser.ts`
2. Update file filter in main process
3. Add tests with sample files
4. Update documentation

## Questions?

If you have questions:
- Open a discussion on GitHub
- Check existing issues and PRs
- Review documentation

## Recognition

Contributors will be:
- Listed in CONTRIBUTORS.md
- Credited in release notes
- Mentioned in project README

Thank you for contributing to AI Resume Analyzer! 🎉
