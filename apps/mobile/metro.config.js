const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Ensure React Native web works in Expo Router
config.resolver.platformMode = {};

module.exports = config;
