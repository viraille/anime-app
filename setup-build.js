const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));

pkg.main = 'main.js';
pkg.scripts = Object.assign({}, pkg.scripts, {
  start: 'electron .',
  dist: 'electron-builder'
});

pkg.devDependencies = pkg.devDependencies || {};
if (pkg.dependencies && pkg.dependencies.electron) {
  pkg.devDependencies.electron = pkg.dependencies.electron;
  delete pkg.dependencies.electron;
}

pkg.build = {
  appId: 'com.viraille.animeapp',
  productName: 'Anime App',
  electronDist: 'node_modules/electron/dist',
  directories: { output: 'dist-app' },
  files: ['main.js', 'package.json', 'build/icon.png'],
  win: { target: 'nsis', icon: 'build/icon.ico' }
};

fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n');
console.log('package.json mis a jour');
console.log(pkg.scripts);
