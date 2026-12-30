/* Builds assets/js/plugins.js (third-party libraries) and assets/js/main.js (site code). */
const fs = require('fs');
const { minify } = require('terser');

const plugins = [
  'node_modules/jquery/dist/jquery.slim.min.js',
  'node_modules/owl.carousel/dist/owl.carousel.min.js',
  'node_modules/wow.js/dist/wow.min.js',
];

(async () => {
  fs.writeFileSync('assets/js/plugins.js', plugins.map((file) => fs.readFileSync(file, 'utf8')).join(';\n'));
  const { code } = await minify(fs.readFileSync('src/js/main.js', 'utf8'));
  fs.writeFileSync('assets/js/main.js', code);
})();
