const { app, BrowserWindow } = require('electron');
const path = require('path');

const createWindow = () => {
  const win = new BrowserWindow({
    fullscreen: true, // запускаем сразу на весь экран
    frame: false, // убираем рамки и заголовок окна
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
    },
  });

  win.loadURL('http://localhost:5173');

  // Обработчик закрытия окна (если нужен)
  win.on('closed', () => {
    // Можно очистить ресурсы
  });
};

// Завершаем приложение, когда все окна закрыты
app.on('window-all-closed', () => {
  app.quit();
});

app.whenReady().then(() => {
  createWindow();
});
