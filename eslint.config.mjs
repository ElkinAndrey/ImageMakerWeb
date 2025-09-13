import globals from "globals";
import pluginJs from "@eslint/js";
import pluginReact from "eslint-plugin-react";
import pluginPrettier from "eslint-plugin-prettier";
import pluginJest from "eslint-plugin-jest";

export default [
  pluginJs.configs.recommended,
  pluginReact.configs.flat.recommended,
  {
    files: ["**/*.{js,mjs,cjs,jsx,css,module.css}"], // Разрешить файлы
    languageOptions: {
      globals: {
        ...globals.browser, // Стандартные настройки
        __dirname: true, // Разрешить __dirname
        require: true, // Разрешить функцию require()
        module: true,
        process: true,
      },
    },
    plugins: {
      prettier: pluginPrettier, // Добавление связи с Prettier
    },
    rules: {
      "prettier/prettier": "error", // Добавление связи с Prettier
      "react/prop-types": "off", // Отключение подсветки пропсов у компонентов без указания prop-types
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  {
    files: ["**/*.spec.js", "**/*.test.js"],
    plugins: { jest: pluginJest },
    languageOptions: {
      globals: pluginJest.environments.globals.globals,
    },
    rules: {
      "jest/no-disabled-tests": "warn",
      "jest/no-focused-tests": "error",
      "jest/no-identical-title": "error",
      "jest/prefer-to-have-length": "warn",
      "jest/valid-expect": "error",
    },
  },
];
