const buildDevServer = ({ port }) => {
  return {
    historyApiFallback: true, // Добавление роутингов
    port: port ?? 3000, // Порт
    open: true, // Открыть браузер после старта
    hot: true,
    client: {
      logging: "none", // Убрать вывод логов от webpack-dev-server
    },
  };
};

module.exports = buildDevServer;
