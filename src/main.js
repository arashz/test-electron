const { app, BrowserWindow } = require('electron');
const path = require('path');

const isDevelopment = process.env.NODE_ENV === 'development';
const rendererDistPath = path.join(__dirname, '../renderer-dist/index.html');
const devServerURL = process.env.VITE_DEV_SERVER_URL || 'http://localhost:5173';

const createWindow = () => {
  const mainWindow = new BrowserWindow({
    width: 1000,
    height: 720,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js')
    }
  });

  if (isDevelopment) {
    mainWindow.loadURL(devServerURL);
  } else {
    mainWindow.loadFile(rendererDistPath);
  }
};

app.whenReady().then(() => {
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
