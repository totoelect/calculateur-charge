const fs = require('fs');

const requiredFiles = [
  'www/index.html',
  'www/style.css',
  'www/app.js',
  'www/manifest.json',
  'www/service-worker.js'
];

let errors = false;

for (const file of requiredFiles) {

  if (!fs.existsSync(file)) {

    console.error(
      `Fichier manquant : ${file}`
    );

    errors = true;
  }
}

if (errors) {

  process.exit(1);

}

console.log(
  'Build Web OK'
);