const { app, BrowserWindow } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
  });

  win.loadURL('http://localhost:5173');

  // Обработчик закрытия окна
  win.on('closed', () => {
    // Здесь можно что-то делать, если нужно
  });
}

// Когда все окна закрыты — завершаем приложение (и процесс)
app.on('window-all-closed', () => {
  app.quit();
});

app.whenReady().then(() => {
  createWindow();
});
