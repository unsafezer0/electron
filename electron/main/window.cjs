const { BrowserWindow } = require("electron");
const path = require("path");

const isDev = !require("electron").app.isPackaged;

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 720,
    title: "Your App",
    icon: path.join(__dirname, "..", "..", "public", "icon.png"),
    webPreferences: {
      preload: path.join(__dirname, "..", "preload", "index.cjs"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
    },
  });

  require("electron").session.defaultSession.webRequest.onHeadersReceived(
    (details, callback) => {
      callback({
        responseHeaders: {
          ...details.responseHeaders,
          "Content-Security-Policy": [
            isDev
              ? "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; connect-src 'self' ws://localhost:*"
              : "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'",
          ],
        },
      });
    },
  );

  if (isDev) {
    win.loadURL("http://localhost:5173");
    if (process.env.OPEN_DEVTOOLS) {
      win.webContents.openDevTools();
    }
  } else {
    win.loadFile(path.join(__dirname, "..", "..", "dist", "index.html"));
  }

  return win;
}

module.exports = { createWindow };
