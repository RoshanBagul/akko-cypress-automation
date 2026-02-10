### Payment Testing Strategy

Stripe card entry is not automated in Cypress due to secure cross-origin iframes.
UI tests mock the checkout API to validate the purchase flow.

Stripe payment logic is tested separately at the backend using Jest and Stripe test
PaymentMethods (pm_card_visa), ensuring PCI compliance and test stability.

RoshanBagul/akko-cypress-automation.git

—— Stripe Test API Secret Key ————————————————————————
locations:
   - commit: 25c59fa4445b226e305a961eb09b15524767d3be
     path: .env:1