const { app, BrowserWindow } = require('electron');
const { ElectronBlocker } = require('@ghostery/adblocker-electron');
const fetch = require('cross-fetch');

const HOME = 'https://anime-sama.tv/';

async function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    webPreferences: {
      contextIsolation: true,
      sandbox: true
    }
  });

  // Bloqueur de pub et de traqueurs (listes EasyList, uBlock, etc.)
  const blocker = await ElectronBlocker.fromPrebuiltAdsAndTracking(fetch);
  blocker.enableBlockingInSession(win.webContents.session);

  // Empêche les popups et les nouveaux onglets de pub
  win.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));

  win.loadURL(HOME);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
