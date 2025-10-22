// index.js
const { app, BrowserWindow, ipcMain, Menu, dialog } = require("electron");
const { autoUpdater } = require("electron-updater");
const { spawn } = require("child_process");
const path = require("path");
const http = require("http");

// Use a more reliable isDev check
const isDev = process.env.NODE_ENV === "development";

if (isDev) {
  require("electron-reload")(__dirname, {
    electron: require(`${__dirname}/node_modules/electron`),
  });
}

let mainWindow;
let backendProcess;
const BACKEND_PORT = process.env.PORT || 5001; // Use a consistent port
const MAX_RETRIES = 60; // 30 retries = 30 seconds

function startBackend() {
  let backendScript;
  let backendDir;

  if (isDev) {
    // In development, backend is in a sibling folder
    backendScript = path.join(__dirname, "backend", "index.js");
    backendDir = path.join(__dirname, "backend");
  } else {
    // In production, the files are packed. `asar: false` places them in `app` folder inside `resources`.
    backendScript = path.join(process.resourcesPath, "app", "backend", "index.js");
    backendDir = path.join(process.resourcesPath, "app", "backend");
  }

  console.log(`Starting backend from: ${backendScript}`);

  backendProcess = spawn(process.execPath, [backendScript], {
    cwd: backendDir,
    detached: false,
    stdio: "pipe", // Capture stdio
    env: {
      ...process.env,
      NODE_ENV: isDev ? "development" : "production",
      PORT: BACKEND_PORT,
      ELECTRON_RUN_AS_NODE: "1", // Important for some native modules
      ELECTRON_USER_DATA_PATH: app.getPath('userData'), // Pass the userData path to backend
    },
  });

  backendProcess.stdout.on("data", (data) => {
    console.log(`Backend stdout: ${data.toString().trim()}`);
  });

  backendProcess.stderr.on("data", (data) => {
    console.error(`Backend stderr: ${data.toString().trim()}`);
  });

  backendProcess.on("close", (code) => {
    console.log(`Backend process exited with code ${code}`);
    // Optionally, notify the user if the backend crashes
  });

  backendProcess.on("error", (err) => {
    console.error("Failed to start backend process:", err);
    if (mainWindow && !mainWindow.isDestroyed()) {
      dialog.showErrorBox(
        "Backend Error",
        `The backend server failed to start: ${err.message}`
      );
    }
  });
}

// Health check to see if the backend is responsive
function checkBackendHealth() {
  return new Promise((resolve) => {
    const options = {
      host: '127.0.0.1',
      port: BACKEND_PORT,
      path: '/',
      method: 'GET',
      timeout: 1000, // 1 second timeout
    };

    const req = http.request(options, (res) => {
      // The server is up if it responds, regardless of status code (200 for '/', 404 for other routes)
      console.log(`Backend health check status: ${res.statusCode}`);
      resolve(true);
    });

    req.on('error', (err) => {
      // Server is not ready yet
      resolve(false);
    });

    req.on('timeout', () => {
      // Request timed out
      req.destroy();
      resolve(false);
    });

    req.end();
  });
}

// Function to wait for the backend to start, with retries
async function waitForBackend(retries = 0) {
  // if (retries >= MAX_RETRIES) {
  //   console.error("Backend did not start in time.");
  //   if (mainWindow && !mainWindow.isDestroyed()) {
  //     dialog.showErrorBox(
  //       "Application Error",
  //       "The backend server failed to start. The application cannot continue. Please try restarting it."
  //     );
  //   }
  //   return false;
  // }

  if (retries >= MAX_RETRIES) {
    console.error("Backend did not start in time.");

    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.loadURL(`data:text/html;charset=utf-8,
      <body style="font-family: sans-serif; text-align: center; padding: 2rem; background-color: #1e1e1e; color: #d4d4d4;">
        <h1>Backend Failed to Start</h1>
        <p>The backend server took too long to respond. You can relaunch the app to try again.</p>
        <button id="relaunchBtn" style="margin-top: 20px; background-color: #0078d4; border: none; padding: 10px 20px; color: white; border-radius: 8px; cursor: pointer;">Relaunch Application</button>
        <script>
          const { ipcRenderer } = require('electron');
          document.getElementById('relaunchBtn').addEventListener('click', () => {
            ipcRenderer.send('relaunch-app');
          });
        </script>
      </body>
    `);
    }

    return false;
  }

  const isReady = await checkBackendHealth();
  if (isReady) {
    console.log("Backend is ready and responsive!");
    return true;
  }

  console.log(`Waiting for backend... (attempt ${retries + 1}/${MAX_RETRIES})`);
  await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second
  return waitForBackend(retries + 1);
}

async function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    show: false, // Don't show until ready
    webPreferences: {
      contextIsolation: true,
      preload: path.join(__dirname, "preload.js"),
    },
    icon: path.join(__dirname, "app/public/assets", "icon.png"),
    autoHideMenuBar: true,
  });

  Menu.setApplicationMenu(null);

  if (isDev) {
    // In dev, load from the Vite dev server
    mainWindow.loadURL("http://localhost:5173");
    mainWindow.webContents.openDevTools();
    mainWindow.show();
  } else {
    // In production, show a loading screen first
    const loadingPath = path.join(__dirname, "loading.html");
    mainWindow.loadFile(loadingPath);
    mainWindow.show();

    // Then, wait for the backend to be ready
    const backendReady = await waitForBackend();

    if (backendReady) {
      // Once backend is ready, load the main application
      const indexPath = path.join(__dirname, "dist", "app", "index.html");
      mainWindow.loadFile(indexPath);
      // mainWindow.webContents.openDevTools();
    } else {
      // If backend fails, show an error message in the window
      mainWindow.loadURL(`data:text/html;charset=utf-8,
        <body style="font-family: sans-serif; text-align: center; padding: 2rem; background-color: #1e1e1e; color: #d4d4d4;">
          <h1>Backend Failed to Start</h1>
          <p>The local server could not be started. Please try restarting the application.</p>
        </body>
      `);
    }
  }
}

function setupAutoUpdater() {
  autoUpdater.autoDownload = false;

  autoUpdater.on("checking-for-update", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("update-checking");
    }
  });

  autoUpdater.on("update-available", (info) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("update-available", info);
    }
  });

  autoUpdater.on("update-not-available", () => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("update-not-available");
    }
  });

  autoUpdater.on("error", (err) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("update-error", err.message);
    }
  });

  autoUpdater.on("download-progress", (progress) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("update-progress", progress);
    }
  });

  autoUpdater.on("update-downloaded", (info) => {
    if (mainWindow && !mainWindow.isDestroyed()) {
      mainWindow.webContents.send("update-downloaded", info);
    }
  });

  ipcMain.on("confirm-download", () => {
    autoUpdater.downloadUpdate();
  });

  ipcMain.on("install-update", () => {
    autoUpdater.quitAndInstall();
  });

  // Add manual check trigger
  ipcMain.on("check-for-updates", () => {
    console.log("Manual update check triggered");
    if (!isDev) {
      autoUpdater.checkForUpdates();
    }
  });
}

app.whenReady().then(() => {
  // Set the app name to ensure proper userData directory
  app.setName("abodegroupscrm");

  startBackend();
  createWindow();
  setupAutoUpdater();

  if (!isDev) {
    // autoUpdater.checkForUpdatesAndNotify();
    setTimeout(() => {
      console.log("Checking for updates on startup...");
      autoUpdater.checkForUpdates();
    }, 3000);
  }

  app.on("activate", () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

ipcMain.on("relaunch-app", () => {
  app.relaunch();
  app.exit(0);
});

app.on("before-quit", () => {
  if (backendProcess && !backendProcess.killed) {
    backendProcess.kill("SIGTERM");
  }
});

app.on("window-all-closed", () => {
  if (process.platform !== "darwin") {
    app.quit();
  }
});