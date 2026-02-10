const stripe = require('./stripeClient');

async function createSuccessfulPayment() {
  return await stripe.paymentIntents.create({
    amount: 500,
    currency: 'gbp',

    payment_method: 'pm_card_visa',
    payment_method_types: ['card'],

    // automatic_payment_methods: {
    //   enabled: true,
    //   allow_redirects: 'never'
    // },

    confirm: true,
    description: 'UI + Backend integration test',


    shipping: {
      name: 'alyson test',
      address: {
        line1: '123 Test Street',
        city: 'Mumbai',
        state: 'MH',
        postal_code: '400001',
        country: 'IN'
      }
    }
  });
}

module.exports = { createSuccessfulPayment };
