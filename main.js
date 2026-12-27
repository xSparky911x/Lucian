const { app, BrowserWindow, shell, Tray, Menu, nativeImage } = require('electron');
const path = require('path');

let win;
let tray;
let attention = false; // a notification arrived while the window was hidden

// --- Tray bulb: lit while the window is open or Muse wants attention,
// --- unlit while Lucian is just waiting in the tray ---
function trayIcon() {
  const lit = attention || (win && win.isVisible() && !win.isMinimized());
  const file = lit ? 'icon.png' : 'icon-unlit.png';
  return nativeImage.createFromPath(path.join(__dirname, file)).resize({ width: 22, height: 22 });
}

function updateTray() {
  if (tray) tray.setImage(trayIcon());
}

// --- Single instance: second launch focuses the existing window ---
const gotLock = app.requestSingleInstanceLock();
if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (win) {
      if (!win.isVisible()) win.show();
      if (win.isMinimized()) win.restore();
      win.focus();
    }
  });
}

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 860,
    title: 'Lucian',
    autoHideMenuBar: true,
    icon: path.join(__dirname, 'icon.png'),
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
    },
  });

  win.loadURL('https://muse.ai');

  // Bulb on when open, off when hidden/minimized
  win.on('show', () => { attention = false; updateTray(); });
  win.on('focus', () => { attention = false; updateTray(); });
  win.on('hide', updateTray);
  win.on('minimize', updateTray);
  win.on('restore', updateTray);

  // Light the bulb on attention: page-title changes while hidden, and
  // web notifications (the injected watcher below marks the title)
  win.on('page-title-updated', (event, title) => {
    if (title.startsWith('🔔')) {
      attention = true;
      updateTray();
      win.webContents.executeJavaScript(
        "document.title = document.title.replace(/^🔔 /, '')"
      ).catch(() => {});
    } else if (!win.isVisible() || win.isMinimized()) {
      attention = true;
      updateTray();
    }
  });

  // Watch for web notifications from muse.ai. Runs in the page, wraps
  // the Notification constructor (original preserved), and signals us
  // by marking the title, which page-title-updated above catches.
  win.webContents.on('dom-ready', () => {
    win.webContents.executeJavaScript(`
      if (!window.__lucianNotificationWatch && window.Notification) {
        window.__lucianNotificationWatch = true;
        const OriginalNotification = window.Notification;
        function LucianNotification(title, options) {
          if (!document.title.startsWith('🔔')) {
            document.title = '🔔 ' + document.title;
          }
          return new OriginalNotification(title, options);
        }
        LucianNotification.prototype = OriginalNotification.prototype;
        Object.defineProperty(LucianNotification, 'permission', {
          get: () => OriginalNotification.permission,
        });
        LucianNotification.requestPermission = (...a) =>
          OriginalNotification.requestPermission(...a);
        try { window.Notification = LucianNotification; } catch (e) {}
      }
    `).catch(() => {});
  });

  // Right-click context menu (paste, copy, etc.)
  win.webContents.on('context-menu', (event, params) => {
    const menu = Menu.buildFromTemplate([
      { role: 'undo', enabled: params.editFlags.canUndo },
      { role: 'redo', enabled: params.editFlags.canRedo },
      { type: 'separator' },
      { role: 'cut', enabled: params.editFlags.canCut },
      { role: 'copy', enabled: params.editFlags.canCopy },
      { role: 'paste', enabled: params.editFlags.canPaste },
      { type: 'separator' },
      { role: 'selectAll' },
    ]);
    menu.popup();
  });

  // Links to non-Muse sites open in your real browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (!url.startsWith('https://muse.ai')) {
      shell.openExternal(url);
      return { action: 'deny' };
    }
    return { action: 'allow' };
  });

  // Close button hides to tray instead of quitting
  win.on('close', (event) => {
    if (!app.isQuitting) {
      event.preventDefault();
      win.hide();
    }
  });
}

function createTray() {
  tray = new Tray(trayIcon());
  tray.setToolTip('Lucian');
  tray.setContextMenu(Menu.buildFromTemplate([
    { label: 'Show Lucian', click: () => { win.show(); win.focus(); } },
    { type: 'separator' },
    { label: 'Quit', click: () => { app.isQuitting = true; app.quit(); } },
  ]));
  tray.on('click', () => {
    if (win.isVisible()) win.hide();
    else { win.show(); win.focus(); }
  });
}

app.whenReady().then(() => {
  if (!gotLock) return;
  createWindow();
  createTray();
  updateTray();
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
