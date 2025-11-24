const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  // Add any functions you want to expose to your web app here
  // For example, to send a notification:
  sendNotification: (title, body) => ipcRenderer.send('notify', { title, body })
});