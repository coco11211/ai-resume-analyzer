import Database from 'better-sqlite3';
import { Logger } from '../utils/Logger';

const logger = new Logger('DatabaseManager');

export interface AnalysisRecord {
  id: number;
  fileName: string;
  filePath: string;
  analyzedAt: string;
  score: number;
  category: string;
  analysisData: string; // JSON string
}

export class DatabaseManager {
  private db: Database.Database;
  private dbPath: string;

  constructor(dbPath: string) {
    this.dbPath = dbPath;
    this.db = new Database(dbPath);
    this.db.pragma('journal_mode = WAL');
  }

  async initialize(): Promise<void> {
    logger.info('Initializing database...');

    const createTableSQL = `
      CREATE TABLE IF NOT EXISTS analyses (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        fileName TEXT NOT NULL,
        filePath TEXT NOT NULL,
        analyzedAt TEXT NOT NULL,
        score REAL NOT NULL,
        category TEXT NOT NULL,
        analysisData TEXT NOT NULL
      )
    `;

    const createIndexSQL = `
      CREATE INDEX IF NOT EXISTS idx_analyzedAt ON analyses(analyzedAt DESC)
    `;

    this.db.exec(createTableSQL);
    this.db.exec(createIndexSQL);

    logger.info('Database initialized successfully');
  }

  async saveAnalysis(
    fileName: string,
    filePath: string,
    score: number,
    category: string,
    analysisData: any
  ): Promise<number> {
    const stmt = this.db.prepare(`
      INSERT INTO analyses (fileName, filePath, analyzedAt, score, category, analysisData)
      VALUES (?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      fileName,
      filePath,
      new Date().toISOString(),
      score,
      category,
      JSON.stringify(analysisData)
    );

    logger.info(`Analysis saved with ID: ${result.lastInsertRowid}`);
    return result.lastInsertRowid as number;
  }

  async getAnalysisHistory(limit: number = 50): Promise<AnalysisRecord[]> {
    const stmt = this.db.prepare(`
      SELECT * FROM analyses
      ORDER BY analyzedAt DESC
      LIMIT ?
    `);

    const rows = stmt.all(limit) as AnalysisRecord[];
    return rows;
  }

  async getAnalysis(id: number): Promise<any | null> {
    const stmt = this.db.prepare('SELECT * FROM analyses WHERE id = ?');
    const row = stmt.get(id) as AnalysisRecord | undefined;

    if (!row) {
      return null;
    }

    return {
      ...row,
      analysisData: JSON.parse(row.analysisData),
    };
  }

  async deleteAnalysis(id: number): Promise<void> {
    const stmt = this.db.prepare('DELETE FROM analyses WHERE id = ?');
    stmt.run(id);
    logger.info(`Analysis ${id} deleted`);
  }

  async clearAllAnalyses(): Promise<void> {
    this.db.exec('DELETE FROM analyses');
    logger.info('All analyses cleared');
  }

  close(): void {
    this.db.close();
    logger.info('Database connection closed');
  }
}
