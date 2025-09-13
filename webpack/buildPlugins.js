const HtmlWebpackPlugin = require("html-webpack-plugin"); // Плагин для добавления html
const MiniCssExtractPlugin = require("mini-css-extract-plugin"); // Плагин для сборки css в отдельный файл
const CopyWebpackPlugin = require("copy-webpack-plugin"); // Плагин для копирования файлов
const ReactRefreshWebpackPlugin = require("@pmmmwh/react-refresh-webpack-plugin"); // Плагин для обновления кода без перезагрузки страницы

/** Плагины */
const buildPlugins = ({ isDev, paths }) => {
  const plugins = [];

  plugins.push(new HtmlWebpackPlugin({ template: paths.html })); // Ссылка до html файла, который будет использоваться в качестве шаблона

  plugins.push(
    new CopyWebpackPlugin({
      patterns: [
        {
          from: paths.public, // Путь, откуда нужно копировать
          to: ".", // Путь, куда нужно копировать
          globOptions: {
            dot: true, // включая скрытые файлы (например .htaccess)
            ignore: ["**/index.html"], // Игнорируя index.html
          },
        },
      ],
    }),
  );

  if (isDev) {
    plugins.push(new ReactRefreshWebpackPlugin()); // Плагин для обновления кода без перезагрузки страницы
  }

  if (!isDev) {
    plugins.push(
      new MiniCssExtractPlugin({
        filename: "css/[name].[contenthash:8].css", // Путь сохранения при сборке
        chunkFilename: "css/[name].[contenthash:8].css", // Путь сохранения при сборке
      }),
    );
  }

  return plugins;
};

module.exports = buildPlugins;
