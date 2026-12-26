const { app, BrowserWindow, ipcMain } = require("electron");
const path = require("path");
const { getCalendarEvents } = require('./google-calendar');

function createWindow() {
  const win = new BrowserWindow({
    title: "My little calendar",
    width: 620,
    height: 400,
    minWidth: 400,
    minHeight: 280,
    resizable: true,
    maximizable: true,
    fullscreenable: false,
    frame: false, 
    transparent: true,
    hasShadow: true,
    background: "#00000000",
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      preload: path.join(__dirname, "preload.js")
    }
  });

  win.loadFile("index.html");
}

ipcMain.handle('get-calendar-events', async () => {
  try {
    const events = await getCalendarEvents();
    return events;
  } catch (error) {
    console.error("Error al obtener eventos:", error);
    return { error: error.message };
  }
});

app.whenReady().then(createWindow);

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") app.quit();
});
