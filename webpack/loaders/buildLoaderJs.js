/** Лоадер для работы js */
const buildLoaderJs = ({ isDev = false }) => {
  return {
    test: /\.jsx?$/, // определяем тип файлов
    exclude: /(node_modules)/, // исключаем из обработки папку node_modules
    loader: require.resolve("babel-loader"), // определяем загрузчик
    options: {
      presets: ["@babel/preset-react"], // используемые плагины
      plugins: isDev ? [require.resolve("react-refresh/babel")] : undefined, // Плагин для обновления кода без перезагрузки страницы
    },
  };
};

module.exports = buildLoaderJs;
