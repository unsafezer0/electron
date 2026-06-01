# Electron Template

![Electron](https://img.shields.io/badge/Electron-47848F)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC)
![License](https://img.shields.io/github/license/unsafezer0/electron)
![Release](https://img.shields.io/github/v/release/unsafezer0/electron)

A minimal, secure base template for Electron desktop apps, created by [unsafezero](https://github.com/unsafezer0).

**Stack:** Electron · Vite · React · TypeScript · Tailwind CSS

## Usages

Initialize a new project

```bash
npx degit unsafezer0/electron my-new-app
```

## Quick Start

```bash
bun install

bun run dev

bun run dev:web

bun run build

bun run electron:build

bun run electron:build:win
```

## Project Structure

```
├── electron/
│   ├── main/
│   │   ├── index.cjs      Electron main process
│   │   ├── window.cjs     Window creation
│   │   └── ipc/
│   │       └── app.cjs    IPC handlers
│   ├── preload/
│   │   └── index.cjs      Preload script
│   └── constants.cjs      Shared IPC constants
├── index.html             HTML entry point
├── vite.config.ts         Vite configuration
├── package.json           Dependencies, scripts, builder config
├── tsconfig.json          TypeScript project references
├── tsconfig.app.json      TS config for src/ (React)
├── tsconfig.node.json     TS config for vite.config.ts
├── eslint.config.js       ESLint flat config
├── public/
│   └── favicon.svg        App favicon
└── src/
    ├── main.tsx           React entry point
    ├── index.css          Global styles + design tokens
    ├── App.tsx            Root component
    ├── App.css            App component styles
    └── electron.d.ts      TypeScript types for the IPC bridge
```

## IPC Bridge

Communication between the renderer and main process goes through a typed bridge exposed by `preload.cjs`:

```tsx
const version = await window.electronAPI.getAppVersion();
```

**Adding new IPC channels:**

1. Add a handler in `electron/main/ipc/app.cjs`:

   ```js
   const { ipcMain } = require("electron");

   ipcMain.handle("my-channel", async (event, arg) => {});
   ```

2. Expose it in `electron/preload/index.cjs`:

   ```js
   contextBridge.exposeInMainWorld("electronAPI", {
     myMethod: (arg) => ipcRenderer.invoke("my-channel", arg),
   });
   ```

3. Add the type in `src/electron.d.ts`:
   ```ts
   export interface ElectronAPI {
     myMethod: (arg: string) => Promise<string>;
   }
   ```

For one-way messages (fire-and-forget), use `send` / `on` instead of `invoke` / `handle`. The allowed channel lists in `preload.cjs` act as a whitelist.

## Customizing for a New Project

1. Update `name`, `description`, `appId`, `productName` in `package.json`
2. Replace `public/icon.png` with your app icon
3. Edit the window title in `main.cjs`
4. Build your UI in `src/`
