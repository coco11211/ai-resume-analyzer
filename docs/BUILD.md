# Building AI Resume Analyzer for Windows 11

This guide explains how to build the AI Resume Analyzer application for Windows 11.

## Prerequisites

Before building, ensure you have:

- **Node.js** 18.x or higher (LTS recommended)
- **npm** 9.x or higher (comes with Node.js)
- **Git** for version control
- **Windows 11** (for testing Windows builds)
- At least **2GB free disk space**

## Quick Build

For a quick production build:

```bash
# Install dependencies
npm install

# Build the application
npm run build:win
```

The installer will be created in the `release/` directory.

## Detailed Build Process

### Step 1: Clone and Install

```bash
# Clone the repository
git clone https://github.com/coco11211/ai-resume-analyzer.git
cd ai-resume-analyzer

# Install all dependencies
npm install
```

This will install:
- Electron and build tools
- React and UI libraries
- Analysis libraries (Natural, PDF-Parse, etc.)
- Development tools (TypeScript, Vite, etc.)

### Step 2: Development Build

For development and testing:

```bash
# Start the development server
npm run dev
```

This will:
- Start Vite dev server on http://localhost:5173
- Compile TypeScript for main process
- Launch Electron application
- Enable hot-reload for changes

### Step 3: Production Build

#### 3.1 Build Application Code

```bash
# Build both renderer and main process
npm run build
```

This creates:
- `dist/renderer/` - React application (HTML, CSS, JS)
- `dist/main.js` - Electron main process
- `dist/preload.js` - Preload script

#### 3.2 Create Windows Installer

```bash
# Create NSIS installer and portable executable
npm run build:win
```

Or for portable version only:

```bash
npm run build:win:portable
```

Output files in `release/`:
- `AI Resume Analyzer Setup 1.0.0.exe` - NSIS installer
- `AI-Resume-Analyzer-Portable-1.0.0.exe` - Portable executable

### Step 4: Icon Preparation (Optional)

The project includes an SVG icon. For best results:

1. **Convert SVG to PNG**:
   ```bash
   # Using ImageMagick (if installed)
   magick convert -background none -density 1024 build/icon.svg -resize 512x512 build/icon.png
   ```

2. **Convert PNG to ICO**:
   ```bash
   # Using ImageMagick
   magick convert build/icon.png -define icon:auto-resize=256,128,64,48,32,16 build/icon.ico
   ```

   Or use online tools:
   - [ICO Convert](https://icoconvert.com/)
   - [ConvertICO](https://convertico.com/)

## Build Configuration

### electron-builder Configuration

Located in `package.json` under `"build"`:

```json
{
  "build": {
    "appId": "com.airesume.analyzer",
    "productName": "AI Resume Analyzer",
    "directories": {
      "output": "release",
      "buildResources": "build"
    },
    "win": {
      "target": ["nsis", "portable"],
      "icon": "build/icon.ico"
    }
  }
}
```

### TypeScript Configuration

Two configurations:
- `tsconfig.json` - Renderer process (React)
- `tsconfig.main.json` - Main process (Electron)

### Vite Configuration

`vite.config.ts` handles:
- React plugin
- Path aliases
- Build optimization
- Development server

## Build Scripts Explained

### `npm run dev`
- Runs Vite dev server and Electron concurrently
- Hot-reload for React components
- Recompile on main process changes
- Chrome DevTools enabled

### `npm run build`
- TypeScript compilation for main process
- Vite build for renderer process
- Minification and optimization
- Source maps generation

### `npm run build:win`
- Runs `npm run build`
- Executes electron-builder for Windows
- Creates installer and portable executable
- Signs application (if certificate provided)

## Build Optimization

### Reducing Bundle Size

1. **Tree Shaking**: Already enabled in Vite
2. **Code Splitting**: Vite handles automatically
3. **Dependencies**: Only production deps are bundled

### Performance Optimization

```bash
# Analyze bundle size
npm run build -- --analyze

# Production build with optimizations
NODE_ENV=production npm run build:win
```

## Troubleshooting

### Common Build Issues

#### Issue: "electron-builder not found"
```bash
# Reinstall dependencies
rm -rf node_modules
npm install
```

#### Issue: "TypeScript compilation errors"
```bash
# Check TypeScript version
npx tsc --version

# Run type check
npm run type-check
```

#### Issue: "Icon file not found"
- Ensure `build/icon.ico` exists
- Or remove icon reference from package.json temporarily

#### Issue: "Native module compilation fails"
```bash
# Rebuild native modules for Electron
npm run rebuild
# or
npx electron-rebuild
```

### Build Performance

Speed up builds:

1. **Disable antivirus temporarily** during build
2. **Use SSD** for better I/O performance
3. **Close other applications** to free RAM
4. **Use npm cache**: `npm cache verify`

## Testing the Build

### Before Distribution

1. **Install the application**:
   ```bash
   # Run the installer
   ./release/AI\ Resume\ Analyzer\ Setup\ 1.0.0.exe
   ```

2. **Test all features**:
   - File upload (PDF, DOCX, TXT)
   - Analysis functionality
   - History persistence
   - Export reports
   - Error handling

3. **Test on clean system**:
   - Install on VM or fresh Windows installation
   - Ensure no missing dependencies
   - Check startup performance

### Automated Testing

```bash
# Run all tests
npm test

# Check code coverage
npm test -- --coverage

# Lint code
npm run lint
```

## Distribution

### NSIS Installer Features

- Custom installation directory
- Desktop shortcut creation
- Start menu shortcut
- Uninstaller included
- Update detection (future)

### Portable Executable

- No installation required
- Run from USB drive
- Stores data in same directory
- Perfect for testing

## Signing (Optional)

For production releases:

1. Obtain code signing certificate
2. Update package.json:
   ```json
   {
     "win": {
       "certificateFile": "path/to/cert.pfx",
       "certificatePassword": "password"
     }
   }
   ```

3. Build: `npm run build:win`

## CI/CD Integration

### GitHub Actions Example

```yaml
name: Build Windows App
on: [push]
jobs:
  build:
    runs-on: windows-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm test
      - run: npm run build:win
      - uses: actions/upload-artifact@v2
        with:
          name: windows-installer
          path: release/*.exe
```

## Build Artifacts

After successful build:

```
release/
├── AI Resume Analyzer Setup 1.0.0.exe       # NSIS installer (~120MB)
├── AI-Resume-Analyzer-Portable-1.0.0.exe   # Portable (~120MB)
├── win-unpacked/                            # Unpacked application files
└── builder-debug.yml                        # Build debug info
```

## Next Steps

After building:

1. Test the application thoroughly
2. Prepare release notes
3. Update version in package.json
4. Tag release in git
5. Upload to distribution platform
6. Update documentation

## Resources

- [Electron Builder Docs](https://www.electron.build/)
- [Vite Documentation](https://vitejs.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## Questions?

For build issues:
- Check [Troubleshooting](#troubleshooting) section
- Review GitHub Issues
- Open a new issue with build logs

---

**Note**: First build may take 5-10 minutes as dependencies are downloaded and compiled. Subsequent builds are much faster (1-2 minutes).
