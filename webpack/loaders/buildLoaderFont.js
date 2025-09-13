/** Лоадер для работы со шрифтами */
const buildLoaderFont = () => {
  return {
    test: /\.(woff|woff2|eot|ttf|otf)$/i,
    type: "asset/resource",
    generator: {
      filename: "fonts/[name][ext]", // Помещает все шрифты в отдельную папку
    },
  };
};

module.exports = buildLoaderFont;
