const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('api', {
  fetchCalendar: () => ipcRenderer.invoke('get-calendar-events')
});