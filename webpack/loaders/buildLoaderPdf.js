/** Лоадер для работы с pdf */
const buildLoaderPdf = () => {
  return {
    test: /\.pdf$/,
    type: "asset/resource",
    generator: {
      filename: "pdf/[name][ext]", // Помещает все pdf в отдельную папку
    },
  };
};

module.exports = buildLoaderPdf;
