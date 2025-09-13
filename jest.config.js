process.env.TZ = "Asia/Yekaterinburg";

/** @type {import('jest').Config} */
const config = {
  clearMocks: true,
  testEnvironment: "jsdom",
  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1", // Маппинг для алиаса @/
  },
};

module.exports = config;
