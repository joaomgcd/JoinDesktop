// Modules to control application life and create native browser window
import { app, BrowserWindow } from 'electron';
import squirrelStartup from 'electron-squirrel-startup';

const startApp = () => {
  // This method will be called when Electron has finished
  // initialization and is ready to create browser windows.
  // Some APIs can only be used after this event occurs.
  app.whenReady().then(async () => {
    // Loaded lazily: the server modules read app paths, which need the app to be ready.
    const {Server} = await import("./server/server.js")
    const server = new Server();
    await server.load();
    app.on('activate', function () {
      // On macOS it's common to re-create a window in the app when the
      // dock icon is clicked and there are no other windows open.
      if (BrowserWindow.getAllWindows().length === 0) server.createWindow()
    })
  })

  // Quit when all windows are closed, except on macOS. There, it's common
  // for applications and their menu bar to stay active until the user quits
  // explicitly with Cmd + Q.
  app.on('window-all-closed', function () {
    if (process.platform !== 'darwin') app.quit()
  })
}

// Squirrel (Windows installer) events and second instances quit right away.
if (squirrelStartup || !app.requestSingleInstanceLock()) {
  app.quit();
} else {
  startApp();
}
