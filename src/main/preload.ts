import { contextBridge, ipcRenderer } from 'electron';

// Expose protected methods that allow the renderer process to use ipcRenderer
contextBridge.exposeInMainWorld('electronAPI', {
  analyzeResume: (filePath: string) => ipcRenderer.invoke('analyze-resume', filePath),
  selectFile: () => ipcRenderer.invoke('select-file'),
  getHistory: () => ipcRenderer.invoke('get-history'),
  deleteAnalysis: (id: number) => ipcRenderer.invoke('delete-analysis', id),
  getAnalysis: (id: number) => ipcRenderer.invoke('get-analysis', id),
  exportReport: (id: number) => ipcRenderer.invoke('export-report', id),
});
