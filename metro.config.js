const { getDefaultConfig } = require("expo/metro-config");

const config = getDefaultConfig(__dirname);
config.server = {
  enhanceMiddleware: (middleware) => middleware,
  port: 8081,
};

module.exports = config;
