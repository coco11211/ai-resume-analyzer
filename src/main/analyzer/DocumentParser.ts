import * as fs from 'fs';
import * as path from 'path';
import * as pdfParse from 'pdf-parse';
import * as mammoth from 'mammoth';
import { Logger } from '../utils/Logger';

const logger = new Logger('DocumentParser');

export class DocumentParser {
  async parse(filePath: string): Promise<string> {
    const ext = path.extname(filePath).toLowerCase();

    switch (ext) {
      case '.pdf':
        return this.parsePDF(filePath);
      case '.docx':
      case '.doc':
        return this.parseDOCX(filePath);
      case '.txt':
        return this.parseTXT(filePath);
      default:
        throw new Error(`Unsupported file format: ${ext}`);
    }
  }

  private async parsePDF(filePath: string): Promise<string> {
    try {
      logger.info(`Parsing PDF: ${filePath}`);
      const dataBuffer = fs.readFileSync(filePath);
      const data = await pdfParse(dataBuffer);
      return data.text;
    } catch (error) {
      logger.error('PDF parsing failed', error);
      throw new Error(`Failed to parse PDF: ${(error as Error).message}`);
    }
  }

  private async parseDOCX(filePath: string): Promise<string> {
    try {
      logger.info(`Parsing DOCX: ${filePath}`);
      const result = await mammoth.extractRawText({ path: filePath });
      return result.value;
    } catch (error) {
      logger.error('DOCX parsing failed', error);
      throw new Error(`Failed to parse DOCX: ${(error as Error).message}`);
    }
  }

  private parseTXT(filePath: string): Promise<string> {
    try {
      logger.info(`Parsing TXT: ${filePath}`);
      return Promise.resolve(fs.readFileSync(filePath, 'utf-8'));
    } catch (error) {
      logger.error('TXT parsing failed', error);
      throw new Error(`Failed to parse TXT: ${(error as Error).message}`);
    }
  }
}
