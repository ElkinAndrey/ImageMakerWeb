const modes = require("./modes");
const buildDevServer = require("./buildDevServer");
const buildLoaderImage = require("./loaders/buildLoaderImage");
const buildLoaderPdf = require("./loaders/buildLoaderPdf");
const buildLoaderFont = require("./loaders/buildLoaderFont");
const buildLoaderCss = require("./loaders/buildLoaderCss");
const buildLoaderModuleCss = require("./loaders/buildLoaderModuleCss");
const buildLoaderJs = require("./loaders/buildLoaderJs");
const buildResolve = require("./buildResolve");
const buildPlugins = require("./buildPlugins");
const buildLoaderSvg = require("./loaders/buildLoaderSvg");

const buildWebpack = ({
  port = 3000,
  mode = modes.development,
  paths = {
    output: "",
    entry: "",
    html: "",
    public: "",
    src: "",
  },
}) => {
  mode = mode ?? modes.development;
  const isDev = mode === modes.development;

  return {
    mode: mode, // Режим сборки
    entry: paths.entry, // Точка входа в JS (resolve - скреливает пути, __dirname - текущая папка)

    // Убрать ошибки об большом размере бандла
    performance: {
      maxEntrypointSize: 2 * 1024 * 1024, // Максимальный размер итоговых js и css файлов равен 2 MB
      maxAssetSize: 2 * 1024 * 1024, // Максимальный размер картинок, шрифтов и т.д равен 2 MB
    },

    // Куда и как будет происходить сборка
    output: {
      path: paths.output, // В какую дирректорию
      filename: "js/[name].[contenthash].js", // Какое название файла будет (название формируется автоматический, чтобы браузер обновлял кэш)
      clean: true,
      publicPath: "/",
    },

    // Сервер для разработки с автоматической перезагрузкой
    devServer: isDev ? buildDevServer({ port }) : undefined,

    // Лоадеры
    module: {
      rules: [
        buildLoaderSvg(), // Лоадер для работы с svg
        buildLoaderImage(), // Лоадер для работы с картинками
        buildLoaderPdf(), // Лоадер для работы с pdf
        buildLoaderFont(), // Лоадер для работы со шрифтами
        buildLoaderCss({ isDev }), // Лоадер для работы с обычными CSS файлами (без хеша)
        buildLoaderModuleCss({ isDev }), // Лоадер для работы css
        buildLoaderJs({ isDev }), // Лоадер для работы js
      ],
    },

    // Плагины
    plugins: buildPlugins({ paths, isDev }),

    // Параметры работы с модулями
    resolve: buildResolve({ paths }),
  };
};

module.exports = buildWebpack;
