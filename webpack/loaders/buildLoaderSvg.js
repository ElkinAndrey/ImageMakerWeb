/** Лоадер для работы с svg */
const buildLoaderSvg = () => {
  return {
    test: /\.svg$/i,
    use: ["@svgr/webpack"],
  };
};

module.exports = buildLoaderSvg;
