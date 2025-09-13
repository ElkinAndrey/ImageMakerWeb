/** Лоадер для работы с картинками */
const buildLoaderImage = () => {
  return {
    test: /\.(png|jpg|jpeg|gif)$/i,
    type: "asset/resource",
    generator: {
      filename: "images/[name][ext]", // Помещает все картинки в отдельную папку
    },
  };
};

module.exports = buildLoaderImage;
