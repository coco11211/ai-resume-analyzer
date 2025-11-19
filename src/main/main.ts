import { app, BrowserWindow, ipcMain, dialog } from 'electron';
import * as path from 'path';
import * as fs from 'fs';
import { ResumeAnalyzer } from './analyzer/ResumeAnalyzer';
import { DatabaseManager } from './database/DatabaseManager';
import { Logger } from './utils/Logger';

const logger = new Logger('Main');
let mainWindow: BrowserWindow | null = null;
let analyzer: ResumeAnalyzer;
let database: DatabaseManager;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 1024,
    minHeight: 600,
    webPreferences: {
      nodeIntegration: false,
      contextIsolation: true,
      preload: path.join(__dirname, 'preload.js'),
    },
    backgroundColor: '#1a1a1a',
    show: false,
    frame: true,
    titleBarStyle: 'default',
    icon: path.join(__dirname, '../../build/icon.png'),
  });

  // Load the app
  if (process.env.NODE_ENV === 'development') {
    mainWindow.loadURL('http://localhost:5173');
    mainWindow.webContents.openDevTools();
  } else {
    mainWindow.loadFile(path.join(__dirname, '../renderer/index.html'));
  }

  mainWindow.once('ready-to-show', () => {
    mainWindow?.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });
}

app.whenReady().then(async () => {
  logger.info('Application starting...');

  // Initialize database
  const userDataPath = app.getPath('userData');
  database = new DatabaseManager(path.join(userDataPath, 'resumes.db'));
  await database.initialize();

  // Initialize analyzer
  analyzer = new ResumeAnalyzer(database);

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// IPC Handlers
ipcMain.handle('analyze-resume', async (event, filePath: string) => {
  try {
    logger.info(`Analyzing resume: ${filePath}`);
    const result = await analyzer.analyzeResume(filePath);
    return { success: true, data: result };
  } catch (error) {
    logger.error('Resume analysis failed', error);
    return { success: false, error: (error as Error).message };
  }
});

ipcMain.handle('select-file', async () => {
  try {
    const result = await dialog.showOpenDialog(mainWindow!, {
      properties: ['openFile'],
      filters: [
        { name: 'Documents', extensions: ['pdf', 'docx', 'doc', 'txt'] },
        { name: 'PDF Files', extensions: ['pdf'] },
        { name: 'Word Documents', extensions: ['docx', 'doc'] },
        { name: 'Text Files', extensions: ['txt'] },
      ],
    });

    if (result.canceled) {
      return { success: false, canceled: true };
    }

    return { success: true, filePath: result.filePaths[0] };
  } catch (error) {
    logger.error('File selection failed', error);
    return { success: false, error: (error as Error).message };
  }
});

ipcMain.handle('get-history', async () => {
  try {
    const history = await database.getAnalysisHistory(50);
    return { success: true, data: history };
  } catch (error) {
    logger.error('Failed to get history', error);
    return { success: false, error: (error as Error).message };
  }
});

ipcMain.handle('delete-analysis', async (event, id: number) => {
  try {
    await database.deleteAnalysis(id);
    return { success: true };
  } catch (error) {
    logger.error('Failed to delete analysis', error);
    return { success: false, error: (error as Error).message };
  }
});

ipcMain.handle('get-analysis', async (event, id: number) => {
  try {
    const analysis = await database.getAnalysis(id);
    return { success: true, data: analysis };
  } catch (error) {
    logger.error('Failed to get analysis', error);
    return { success: false, error: (error as Error).message };
  }
});

ipcMain.handle('export-report', async (event, id: number) => {
  try {
    const analysis = await database.getAnalysis(id);
    if (!analysis) {
      throw new Error('Analysis not found');
    }

    const result = await dialog.showSaveDialog(mainWindow!, {
      defaultPath: `resume-analysis-${id}.json`,
      filters: [{ name: 'JSON Files', extensions: ['json'] }],
    });

    if (result.canceled) {
      return { success: false, canceled: true };
    }

    fs.writeFileSync(result.filePath!, JSON.stringify(analysis, null, 2));
    return { success: true, filePath: result.filePath };
  } catch (error) {
    logger.error('Failed to export report', error);
    return { success: false, error: (error as Error).message };
  }
});

// Handle uncaught errors
process.on('uncaughtException', (error) => {
  logger.error('Uncaught exception', error);
});

process.on('unhandledRejection', (reason) => {
  logger.error('Unhandled rejection', reason);
});
