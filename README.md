# Join Desktop
An official desktop app for [Join by Joaoapps](https://joaoapps.com/join/) built in [Electron](https://www.electronjs.org/).

Learn more about it [here](https://joaoapps.com/join/desktop/).

Download the Join app [here](https://play.google.com/store/apps/details?id=com.joaomgcd.join).

## Building

The app runs on Electron 45 and needs Node.js 22.13 or newer.

```
npm install
npm start
```

### macOS on Apple Silicon (arm64)

```
npm install
npm run pack:mac-arm64
```

This writes a native arm64 `Join Desktop.app` to `dist/mac-arm64/`. The build is ad-hoc signed, which is enough to run it on the Mac that built it. To check that nothing in it is Intel-only:

```
find "dist/mac-arm64/Join Desktop.app" -type f -exec sh -c 'file -b "$1" | grep -q Mach-O && lipo -archs "$1"' _ {} \; | sort | uniq -c
```

Every line should say `arm64`. Copy the app to `/Applications` to install it.

`npm run dist` still builds the distributable packages for the current platform.
