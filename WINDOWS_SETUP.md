# Windows 11 Desktop App Setup

The application is currently configured to run as a web application. To run it as a Windows 11 desktop application with Electron, follow these steps:

## Option 1: Run as Web App (Recommended for Development)

Simply run:
```bash
npm start
```

This will start a local web server at http://localhost:5173. Open this URL in your web browser.

The web version has all the same features as the desktop version!

## Option 2: Add Electron Support

If you want to package this as a native Windows 11 application:

### Step 1: Install Electron Dependencies

On a Windows 11 machine with internet access, run:
```bash
npm install electron electron-builder concurrently wait-on --save-dev
```

### Step 2: Update package.json Scripts

Add these scripts to your `package.json`:
```json
"scripts": {
  "dev": "vite",
  "build": "tsc && vite build",
  "build:web": "vite build",
  "start": "vite",
  "preview": "vite preview",
  "electron": "electron .",
  "electron:dev": "concurrently \"vite\" \"wait-on http://localhost:5173 && electron .\"",
  "build:win": "npm run build:web && npm run build:electron && electron-builder --win",
  "build:electron": "tsc -p tsconfig.electron.json"
}
```

### Step 3: Run Electron Version

Development mode:
```bash
npm run electron:dev
```

Build for Windows:
```bash
npm run build:win
```

The executable will be in the `release` folder.

## Using the Web Version on Windows 11

You can also create a desktop shortcut:

1. Run `npm start`
2. Open http://localhost:5173 in Microsoft Edge or Chrome
3. Click the three dots menu → "Apps" → "Install this site as an app"
4. This creates a standalone window that works like a desktop app!

## Features Available in Both Versions

Both the web and desktop versions have:
- Full political simulation
- Trade system
- All visualizations
- Save/load functionality (uses localStorage)
- Dark mode UI
- Real-time updates

## Recommended Approach

For the best experience on Windows 11:

1. Use the web version during development: `npm start`
2. When ready for distribution, install Electron and build: `npm run build:win`
3. Or use the "Install as app" feature in Edge/Chrome for a quick desktop experience

