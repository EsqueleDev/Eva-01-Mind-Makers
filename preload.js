const { contextBridge, ipcRenderer } = require("electron");

contextBridge.exposeInMainWorld("browser", {
  newTab: (url) => ipcRenderer.send("new-tab", url),
  switchTab: (i) => ipcRenderer.send("switch-tab", i),
  runCode: (times) => ipcRenderer.send("run-code", times)
});