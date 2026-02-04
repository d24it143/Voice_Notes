const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Disable the problematic terminal reporter
config.reporter = {
    update() { },
};

module.exports = config;
