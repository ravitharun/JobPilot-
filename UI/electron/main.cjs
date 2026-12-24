
const { app, BrowserWindow, dialog } = require("electron");
const { autoUpdater } = require("electron-updater");
const path = require("path");

let mainWindow;

autoUpdater.autoDownload = false;
autoUpdater.autoInstallOnAppQuit = true;

const createWindow = () => {
    mainWindow = new BrowserWindow({
        width: 1400,
        height: 900,
        minWidth: 1000,
        minHeight: 650,
        title: "JobPilot",
        webPreferences: {
            preload: path.join(__dirname, "preload.cjs"),
            contextIsolation: true,
            nodeIntegration: false
        }
    });

    if (app.isPackaged) {
        mainWindow.loadFile(
            path.join(__dirname, "../dist/index.html")
        );
    } else {
        mainWindow.loadURL("http://localhost:5173");
    }
};

// Check for updates
const checkForUpdates = () => {
    if (!app.isPackaged) return;

    autoUpdater.checkForUpdates().catch(error => {
        console.error("Update check failed:", error);
    });
};

// Update available
autoUpdater.on("update-available", async (info) => {
    const result = await dialog.showMessageBox({
        type: "info",
        title: "JobPilot Update Available",
        message: `New version ${info.version} is available!`,
        detail: "Would you like to download the update?",
        buttons: ["Update Now", "Later"],
        defaultId: 0,
        cancelId: 1
    });

    if (result.response === 0) {
        autoUpdater.downloadUpdate();
    }
});

// Update downloaded
autoUpdater.on("update-downloaded", async () => {
    const result = await dialog.showMessageBox({
        type: "info",
        title: "Update Ready",
        message: "JobPilot update has been downloaded.",
        detail: "Restart JobPilot to install the latest version.",
        buttons: ["Restart Now", "Later"],
        defaultId: 0,
        cancelId: 1
    });

    if (result.response === 0) {
        autoUpdater.quitAndInstall();
    }
});

autoUpdater.on("error", (error) => {
    console.error("Auto update error:", error);
});

app.whenReady().then(() => {
    createWindow();

    if (app.isPackaged) {
        checkForUpdates();
    }

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
