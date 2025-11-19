export interface ElectronAPI {
  analyzeResume: (filePath: string) => Promise<{
    success: boolean;
    data?: any;
    error?: string;
  }>;
  selectFile: () => Promise<{
    success: boolean;
    filePath?: string;
    canceled?: boolean;
    error?: string;
  }>;
  getHistory: () => Promise<{
    success: boolean;
    data?: any[];
    error?: string;
  }>;
  deleteAnalysis: (id: number) => Promise<{
    success: boolean;
    error?: string;
  }>;
  getAnalysis: (id: number) => Promise<{
    success: boolean;
    data?: any;
    error?: string;
  }>;
  exportReport: (id: number) => Promise<{
    success: boolean;
    filePath?: string;
    canceled?: boolean;
    error?: string;
  }>;
}

declare global {
  interface Window {
    electronAPI: ElectronAPI;
  }
}
