// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// import.meta ishlashini ta'minlash uchun
config.transformer.unstable_allowRequireContext = true;

module.exports = config;
