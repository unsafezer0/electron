const { contextBridge, ipcRenderer } = require("electron");
const { IPC } = require("../constants.cjs");

contextBridge.exposeInMainWorld("electronAPI", {
  getAppVersion: () => ipcRenderer.invoke(IPC.APP_VERSION),

  send: (channel, ...args) => {
    const allowed = ["example-channel"];
    if (allowed.includes(channel)) {
      ipcRenderer.send(channel, ...args);
    }
  },

  on: (channel, callback) => {
    const allowed = ["example-channel"];
    if (allowed.includes(channel)) {
      const listener = (_event, ...args) => callback(...args);
      ipcRenderer.on(channel, listener);
      return () => ipcRenderer.removeListener(channel, listener);
    }
    return () => {};
  },
});
