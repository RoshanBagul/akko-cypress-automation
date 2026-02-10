const { defineConfig } = require("cypress");
const { createSuccessfulPayment } = require('./backend-tests/helpers/payments');

module.exports = defineConfig({
  

  //Screenshots
  screenshotsFolder       : 'cypress/screenshots',
  screenshotOnRunFailure  : true,

  //Videos
  video             : true,            //Whether Cypress will capture a video of the tests run with cypress run.
  videosFolder      : 'cypress/videos',
  videoCompression  : false,  

  //Viewport  (Override with cy.viewport() command)
  viewportHeight  : 800,   //Default height in pixels for the application under tests' viewport. 
  viewportWidth   : 1200,  //Default width in pixels for the application under tests' viewport.

  //Timeouts
  defaultCommandTimeout : 5000, //Time, in milliseconds, to wait until most DOM based commands are considered timed out.

   //reports configuration
  reporter: 'cypress-multi-reporters',
  reporterOptions: {
    configFile: 'reporter-config.json',
  },
  

  e2e: {
    baseUrl: "https://staging.checkout.akko.app",

    setupNodeEvents(on, config) {
      on('task', {
        async createStripePayment() {
          const payment = await createSuccessfulPayment();
          return payment;
        }
      });
    }
  },
});
