const MiniCssExtractPlugin = require("mini-css-extract-plugin");

/** Лоадер для работы с обычными CSS файлами (без хеша) */
const buildLoaderCss = ({ isDev = false }) => {
  return {
    test: /\.css$/i,
    exclude: /\.module\.css$/i, // Исключаем CSS Modules
    use: [
      isDev ? "style-loader" : MiniCssExtractPlugin.loader,
      "css-loader", // Не используем modules
    ],
  };
};

module.exports = buildLoaderCss;
