const stripe = require('../helpers/stripeClient');

jest.setTimeout(20000);

describe('Stripe Backend Payment Tests', () => {

  test('should create and confirm PaymentIntent using pm_card_visa', async () => {

    const paymentIntent = await stripe.paymentIntents.create({
      amount: 500, // £5.00
      currency: 'gbp',
      payment_method: 'pm_card_visa',
      payment_method_types: ['card'],
      confirm: true,

      // REQUIRED for India export transactions
      description: 'Test payment for AKKO checkout automation',

      shipping: {
        name: 'Alyson Test',
        address: {
          line1: '123 Test Street',
          city: 'Mumbai',
          state: 'MH',
          postal_code: '400001',
          country: 'IN'
        }
      },

      receipt_email: 'alyson@test.com'
    });

    expect(paymentIntent).toBeDefined();
    expect(paymentIntent.status).toBe('succeeded');
    expect(paymentIntent.currency).toBe('gbp');
  });

});
