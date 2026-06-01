const { app, ipcMain } = require("electron");
const { IPC } = require("../../constants.cjs");

function registerAppIpc() {
  ipcMain.handle(IPC.APP_VERSION, () => app.getVersion());
}

module.exports = { registerAppIpc };
