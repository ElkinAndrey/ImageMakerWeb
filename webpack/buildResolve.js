/** Параметры работы с модулями */
const buildResolve = ({ paths }) => {
  return {
    extensions: [".js", ".jsx", ".ts", ".tsx"], // Автоматическая подстановка расширений в import
    alias: {
      "@": paths.src, // Если указать @ в import, то перейдешь в папку src
    },
  };
};

module.exports = buildResolve;
