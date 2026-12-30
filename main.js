// Import the BrowserWindow class provided by Electron.
const { app, BrowserWindow } = require('electron');
const path = require('path');

app.whenReady().then(() => {
    // Create an instance of BrowserWindow (an actual desktop window).
    const window = new BrowserWindow({
        width: 720,
        height: 420,
        frame: false, // No title or borders
        transparent: true, // Transparent window
        alwaysOnTop: true, // This makes it float above other apps
        resizable: false, // This prevents transparent windows behave oddly when resized
        show: false, // This stays hidden until 'ready-to-show'
    });

    // Listen for the ready-to-show event.
    // When emitted, show the window once.
    window.once('ready-to-show', () => {
        console.log("Electron is ready and window will be shown soon!")
        window.show();
    });

    // During development it loads the Vite dev server
    // Real app will load the built files
    const isDev = !app.isPackaged;
    if (isDev) {
        window.loadURL('http://localhost:5173')
    } else {
        window.loadFile(path.join(__dirname, 'frontend', 'dist', 'index.html'));
    }
})