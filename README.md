# AI Resume Analyzer

A powerful, AI-powered desktop application for Windows 11 that analyzes resumes and provides comprehensive feedback to help job seekers improve their chances of landing their dream job.

![AI Resume Analyzer](build/icon.svg)

## Features

### Comprehensive Analysis
- **Overall Score**: Get a complete evaluation of your resume with a score from 0-100
- **ATS Compatibility**: Check if your resume will pass Applicant Tracking Systems
- **Skill Detection**: Automatically identifies technical skills, soft skills, and programming languages
- **Experience Analysis**: Extracts years of experience and job roles
- **Education Parsing**: Recognizes degrees and institutions
- **Contact Information**: Validates presence of email, phone, LinkedIn, and GitHub

### Intelligent Feedback
- **Strengths**: Identifies what you're doing well
- **Weaknesses**: Points out areas that need improvement
- **Suggestions**: Provides actionable recommendations
- **Readability Score**: Analyzes how easy your resume is to read
- **Keyword Analysis**: Shows the most frequently used keywords

### Modern Features
- **Multi-Format Support**: PDF, DOCX, DOC, and TXT files
- **Beautiful Visualizations**: Charts and graphs for easy understanding
- **History Tracking**: Save and review all your analyses
- **Export Reports**: Download analysis results as JSON
- **Drag & Drop**: Easy file upload interface

## Technology Stack

- **Electron**: Cross-platform desktop framework
- **React**: Modern UI library
- **TypeScript**: Type-safe JavaScript
- **SQLite**: Local database for analysis history
- **Natural**: NLP library for text analysis
- **PDF-Parse**: PDF document parsing
- **Mammoth**: Word document parsing
- **Recharts**: Data visualization

## Installation

### Prerequisites
- Node.js 18+ (LTS version recommended)
- npm or yarn package manager
- Windows 11 (primary target platform)

### Development Setup

1. Clone the repository:
```bash
git clone https://github.com/coco11211/ai-resume-analyzer.git
cd ai-resume-analyzer
```

2. Install dependencies:
```bash
npm install
```

3. Run in development mode:
```bash
npm run dev
```

### Building for Production

#### Build the application:
```bash
npm run build
```

#### Create Windows installer:
```bash
npm run build:win
```

This will create:
- NSIS installer in `release/` directory
- Portable executable version

#### Create portable version only:
```bash
npm run build:win:portable
```

## Project Structure

```
ai-resume-analyzer/
├── src/
│   ├── main/                    # Electron main process
│   │   ├── main.ts             # Application entry point
│   │   ├── preload.ts          # Preload script for IPC
│   │   ├── analyzer/           # Resume analysis engine
│   │   │   ├── ResumeAnalyzer.ts
│   │   │   ├── DocumentParser.ts
│   │   │   ├── TextAnalyzer.ts
│   │   │   ├── SkillExtractor.ts
│   │   │   └── ScoreCalculator.ts
│   │   ├── database/           # SQLite database
│   │   │   └── DatabaseManager.ts
│   │   └── utils/              # Utilities
│   │       └── Logger.ts
│   └── renderer/               # React frontend
│       ├── components/         # React components
│       │   ├── Home.tsx
│       │   ├── Analysis.tsx
│       │   └── History.tsx
│       ├── styles/             # CSS files
│       ├── types/              # TypeScript definitions
│       ├── App.tsx             # Main App component
│       ├── main.tsx            # React entry point
│       └── index.html          # HTML template
├── build/                      # Build resources (icons)
├── dist/                       # Compiled output
├── release/                    # Built installers
├── package.json
├── tsconfig.json
├── tsconfig.main.json
├── vite.config.ts
└── README.md
```

## Usage

### Analyzing a Resume

1. **Launch the Application**
   - Open AI Resume Analyzer from your Start Menu or Desktop

2. **Select a Resume**
   - Click "Choose File" or drag and drop your resume
   - Supported formats: PDF, DOCX, DOC, TXT

3. **Analyze**
   - Click "Analyze Resume"
   - Wait for the analysis to complete (usually 2-5 seconds)

4. **Review Results**
   - View your overall score and category
   - Check ATS compatibility score
   - Review detected skills, experience, and education
   - Read strengths, weaknesses, and suggestions
   - Explore keyword analysis and statistics

5. **Export or Save**
   - Click "Export Report" to download as JSON
   - Analysis is automatically saved to history

### Viewing History

1. Click "History" in the navigation bar
2. Browse your previous analyses
3. Click on any card to view full details
4. Delete old analyses if needed

## Scoring System

### Overall Score (0-100)
- **90-100**: Excellent
- **80-89**: Very Good
- **70-79**: Good
- **60-69**: Fair
- **50-59**: Needs Improvement
- **0-49**: Poor

### Score Components
- **Skills (25%)**: Technical skills, soft skills, programming languages
- **Experience (25%)**: Years of experience and roles
- **Education (15%)**: Degrees and institutions
- **Readability (10%)**: How easy the resume is to read
- **ATS Score (15%)**: Compatibility with tracking systems
- **Content (10%)**: Word count and structure

## ATS Optimization Tips

The analyzer checks for:
- ✅ Contact information (email, phone)
- ✅ Clear section headers (Experience, Education, Skills)
- ✅ Appropriate number of skills (10-15 recommended)
- ✅ Proper word count (400-800 words)
- ❌ Special characters that confuse ATS
- ❌ Unusual formatting

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run build:win` - Create Windows installer
- `npm run build:win:portable` - Create portable executable
- `npm test` - Run tests
- `npm run lint` - Lint code
- `npm run type-check` - Check TypeScript types

### Testing

```bash
npm test
```

### Debugging

Development mode includes:
- Chrome DevTools for renderer process
- Source maps for debugging
- Hot module replacement
- Detailed logging

Logs are stored in:
- Windows: `%APPDATA%/ai-resume-analyzer/logs/`

## Troubleshooting

### Application won't start
- Ensure all dependencies are installed: `npm install`
- Check Node.js version: `node --version` (should be 18+)
- Delete `node_modules` and reinstall

### Analysis fails
- Ensure the resume file isn't corrupted
- Check if the file format is supported
- Try with a different file
- Check logs in AppData folder

### Build issues
- Clear build cache: `rm -rf dist release`
- Rebuild: `npm run build:win`

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Acknowledgments

- Natural language processing powered by Natural.js
- PDF parsing by pdf-parse
- Word document parsing by Mammoth
- Charts and visualizations by Recharts
- Icons by Lucide React

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check the [User Guide](docs/USER_GUIDE.md)
- Review closed issues for solutions

## Roadmap

Future enhancements:
- [ ] Machine learning-based scoring
- [ ] Integration with job posting APIs
- [ ] Resume templates and builder
- [ ] Multi-language support
- [ ] Cloud sync for analysis history
- [ ] Batch analysis for recruiters
- [ ] Custom scoring criteria
- [ ] Resume comparison tool

## Version History

### v1.0.0 (2025)
- Initial release
- Basic resume analysis
- ATS compatibility checking
- Skills extraction
- History tracking
- Export functionality

---

Built with ❤️ using Electron, React, and TypeScript
