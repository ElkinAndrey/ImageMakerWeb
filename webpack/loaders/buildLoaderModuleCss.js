const MiniCssExtractPlugin = require("mini-css-extract-plugin");

/** Лоадер для работы css */
const buildLoaderModuleCss = ({ isDev = false }) => {
  return {
    test: /\.module\.css$/i,
    use: [
      isDev ? "style-loader" : MiniCssExtractPlugin.loader,
      {
        loader: "css-loader",
        options: {
          modules: {
            mode: "local",
            auto: true,
            localIdentName: "[hash:base64]",
          },
        },
      },
    ],
  };
};

module.exports = buildLoaderModuleCss;
