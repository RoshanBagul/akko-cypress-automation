## 🛒 Web Automation – Purchase New Plan (Cypress)
##  📌 Objective

Automate the “Purchase a New Plan” checkout flow of a web application using Cypress, following industry best practices such as Page Object Model (POM) and proper handling of Stripe-based payments.

The automation focuses on functional UI validation, pricing calculations, and navigation, while keeping payment processing secure and stable.
___
## 🛠️ Tech Stack
- Automation Tool: Cypress
- Language: JavaScript
- Framework: Cypress Test Runner
- Design Pattern: Page Object Model (POM)
- Platform: Web (Chrome / Chromium-based browsers)
- App Type: React Web Application
- Payment Gateway: Stripe (mocked in UI tests)
_____
## 📂 Project Structure
```
project-root/
│
├── cypress/
│   ├── e2e/
│   │   └── purchasePlan.cy.js
│   │
│   ├── pages/
│   │   ├── BasePage.js
│   │   └── summaryPage.js
│   │
│   ├── fixtures/
│   │   └── users.json
│   │
│   └── support/
│       └── e2e.js
│
├── backend-tests/              # Backend Stripe tests (separate layer)
│   ├── helpers/
│   └── stripe/
│
├── cypress.config.js
├── package.json
└── README.md
```
___
## ⚙️ Prerequisites
- Node.js (LTS)
- npm
- Google Chrome / Chromium browser
- Internet access (for Stripe backend tests)

___

## 🔐 Environment Setup
Create a **.env** file at the project root (required for backend Stripe tests):
```
STRIPE_SECRET_KEY=sk_test_xxxxxxxxxxxxxxxxx
```
___
## 🧪 Cypress Testing Strategy
**Why Stripe Card Entry Is Not Automated**
- Stripe Elements run inside secure cross-origin iframes
- Cypress cannot reliably:
  - Access iframe internals
  - Inject payment tokens
  - Trigger Stripe’s internal “payment ready” state

**Industry-Standard Approach Used**
- Cypress validates UI behavior only
- Payment APIs are mocked
- Stripe payment logic is tested separately at the backend
___
### Payment Testing Strategy

Stripe card entry is not automated in Cypress due to secure cross-origin iframes.
UI tests mock the checkout API to validate the purchase flow.

Stripe payment logic is tested separately at the backend using Jest and Stripe test
PaymentMethods (pm_card_visa), ensuring PCI compliance and test stability.
____
## ▶️ Run Tests
- npm install
**Run Cypress tests (Interactive)**
- npx cypress open

