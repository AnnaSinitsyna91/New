# Ad Preview Bench (desktop)

Needs Node.js 18+ (https://nodejs.org).

    npm install
    npm start          # run the app
    npm run dist       # build an installer for the OS you are on

Installers land in `dist/`: .dmg on macOS, .exe (NSIS) on Windows, .AppImage on Linux.
Build on each OS you want to ship for. Everything runs offline; fonts are bundled.
