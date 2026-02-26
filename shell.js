function newTab() {
  window.browser.newTab("https://plurall.net");
}

function switchTab(i) {
  window.browser.switchTab(i);
}

function runCodeViaConsole(view, code) {
  if (!view.webContents.debugger.isAttached()) {
    view.webContents.debugger.attach("1.3");
  }

  view.webContents.debugger.sendCommand("Runtime.evaluate", {
    expression: code,
    contextId: 1
  });
}

function runCode(times, event) {
  event?.stopPropagation();
  toggleMenu();
  window.browser.runCode(times);
}

function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.display = menu.style.display === "block" ? "none" : "block";
}

document.getElementById("url").addEventListener("keydown", e => {
  if (e.key === "Enter") {
    window.browser.newTab(e.target.value);
  }
});