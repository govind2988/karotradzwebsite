const postcssImport = require('postcss-import');
const tailwindcss = require('tailwindcss');
const autoprefixer = require('autoprefixer');

const rgbToHex = {
  postcssPlugin: 'postcss-rgb-to-hex',
  Declaration(declaration) {
    declaration.value = declaration.value.replace(/rgba?\(([^()]*(?:\([^()]*\)[^()]*)*)\)/gi, (color, value) => {
      const channels = value.match(/^\s*(\d+(?:\.\d+)?)\s*[, ]+\s*(\d+(?:\.\d+)?)\s*[, ]+\s*(\d+(?:\.\d+)?)(?:\s*[,/]\s*(.+))?\s*$/);
      if (!channels) {
        throw declaration.error(`Cannot convert color to hex: ${color}`);
      }

      let alpha = channels[4] || '1';
      const fallback = alpha.match(/^var\([^,]+,\s*([^)]+)\)$/);
      if (fallback) {
        alpha = fallback[1];
      }

      const opacity = Number(alpha);
      if (!Number.isFinite(opacity) || opacity < 0 || opacity > 1) {
        throw declaration.error(`Cannot convert color alpha to hex: ${color}`);
      }

      const hex = channels.slice(1, 4)
        .map((channel) => Math.round(Number(channel)).toString(16).padStart(2, '0'))
        .join('');
      const alphaHex = Math.round(opacity * 255).toString(16).padStart(2, '0');

      return `#${hex}${opacity < 1 ? alphaHex : ''}`;
    });
  },
};

module.exports = {
  plugins: [postcssImport(), tailwindcss(), rgbToHex, autoprefixer()],
};
