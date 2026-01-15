const { defineConfig } = require("cypress");

module.exports = defineConfig({
  defaultCommandTimeout: 15000,
  watchForFileChanges: false,
  viewportHeight: 1080,
  viewportWidth: 1920,
  e2e: {
    baseUrl: "https://openweathermap.org/",
    apibaseurl: "https://api.openweathermap.org",
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
