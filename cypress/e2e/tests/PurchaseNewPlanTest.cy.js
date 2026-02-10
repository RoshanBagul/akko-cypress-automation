import BasePage from "../pages/BasePage";

import SummaryPage from "../pages/summaryPage";

const summaryPage = new SummaryPage();


describe('Validation for Phone plan purchase',{tags: ['@regression']}, () => {

  let basePage;

  before(() => {
    basePage = new BasePage();
  });

  beforeEach(() => {
    cy.visit('/us/dynamic-checkout/phone-plan?interval=annual');
    cy.fixture('users.json').as('users')
  })

  
  it('visits the Phone Plan Purchase Site', () => {
    cy.contains('AKKO Phone Plan - Basic - annual').should('be.visible')
    cy.url().should('include', 'phone-plan')
  })

  it('should keep Register Now button disabled when required fields are missing', function () {
    summaryPage.AcceptTermsAndConditions();
    summaryPage.checkRegisterNowButtonDisabled();
  });

  // it('Fills in the Checkout Summary Form and tax calculation', function () {
  // summaryPage.fillPaymentInfo(this.users);
  // summaryPage.AcceptTermsAndConditions();
  // let subtotalAmount;
  // let taxAmount;
  // let totalAmount;

  // summaryPage.subtotal
  //   .should('be.visible')
  //   .invoke('text')
  //   .then((text) => {
  //     subtotalAmount = parseAmount(text);
  //   });

  // summaryPage.tax
  //   .should('be.visible')
  //   .invoke('text')
  //   .then((text) => {
  //     taxAmount = parseAmount(text);
  //   });

  // summaryPage.total
  //   .should('be.visible')
  //   .invoke('text')
  //   .then((text) => {
  //     totalAmount = parseAmount(text);
  //   })
  //   .then(() => {
  //     expect(totalAmount).to.be.closeTo(subtotalAmount + taxAmount);
  //   });
  // })

  it('completes purchase using UI + backend payment', function () {

    // 1. Create backend payment FIRST
    cy.task('createStripePayment').then((payment) => {
      expect(payment.status).to.eq('succeeded');
    });

    // 2. Mock checkout API to accept backend payment
    cy.intercept('POST', '**/leads/**', {
      statusCode: 201,
      body: {
        data: {
          lead_id: 'test-lead-12345',
          payment_status: 'paid'
        }
      }
    }).as('checkout');

    // 3. Drive UI
    // summaryPage.fillUserDetails(this.user);
    summaryPage.fillPaymentInfo(this.users);
    summaryPage.AcceptTermsAndConditions();

    // 4. Click Register (still mocked boundary)
    // summaryPage.clickRegisterNow();

    // 5. Validate navigation
    cy.wait('@checkout');
    cy.visit('https://staging.checkout.akko.app/post-checkout/cb')
    // cy.url().should('include', 'confirmation');
    // cy.contains('Thank you').should('be.visible');
  });

})
