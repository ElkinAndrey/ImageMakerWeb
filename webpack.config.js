const path = require("path"); // Модуль предоставляет утилиты для работы с путями к файлам и каталогам.
const buildWebpack = require("./webpack/buildWebpack");

module.exports = (env) => {
  return buildWebpack({
    mode: env.mode,
    port: 3000,
    paths: {
      output: path.resolve(__dirname, "dist"),
      entry: path.resolve(__dirname, "src", "index.jsx"),
      html: path.resolve(__dirname, "public", "index.html"),
      public: path.resolve(__dirname, "public"),
      src: path.resolve(__dirname, "src"),
    },
  });
};
