# Anime App
 
A lightweight, ad-free desktop client for [anime-sama](https://anime-sama.tv/), built with Electron.
 
It opens the site in its own window, blocks ads, trackers and pop-ups, and gives you a clean app experience on Windows.
 
> **Disclaimer:** This is an unofficial, community project. It is not affiliated with, endorsed by, or connected to anime-sama in any way. The app is just a browser window with an ad blocker: it does not host, store, or distribute any video or other copyrighted content. You are responsible for how you use it and for complying with the laws that apply where you live.
 
## Features
 
- Opens anime-sama in a dedicated desktop window
- Built-in ad and tracker blocking, powered by [Ghostery's adblocker](https://github.com/ghostery/adblocker) (EasyList, uBlock-style filter lists)
- Blocks pop-ups and ad tabs
- Custom app icon and a standard Windows installer
 
## Download
 
Grab the latest installer from the [**Releases**](../../releases) page and run `Anime App Setup x.x.x.exe`.
 
> Windows may show a "Windows protected your PC" (SmartScreen) warning because the app is not code-signed. Click **More info**, then **Run anyway**.
 
## Run from source
 
You need [Node.js](https://nodejs.org/) (LTS) installed.
 
```bash
git clone https://github.com/viraille/anime-app.git
cd anime-app
npm install
npm start
```
 
## Build the installer
 
```bash
npm run dist
```
 
The installer is generated in the `dist-app/` folder.
 
## Configuration
 
The site address is set at the top of `main.js`:
 
```js
const HOME = 'https://anime-sama.tv/';
```
 
The site's domain changes from time to time. If the app shows a blank page or a `ERR_NAME_NOT_RESOLVED` error, update this URL to the current address and restart the app.
 
## Built with
 
- [Electron](https://www.electronjs.org/)
- [@ghostery/adblocker-electron](https://github.com/ghostery/adblocker)
- [electron-builder](https://www.electron.build/)
 
## Roadmap
 
- [ ] Remember the last visited page
- [ ] Remember the playback position in videos
- [ ] Settings menu (home page, ad blocker on/off)
 
## Contributing
 
Issues and pull requests are welcome.
 
