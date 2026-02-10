import BasePage from "./BasePage";
const routes = require('../config/routes');

class SummaryPage extends BasePage {
    
    get CheckoutSummaryTitle() {return cy.get('h2[class="fs-4"]'); }
    get FirstName() {return cy.get('input[placeholder="First Name"]');  }
    get lastName() {return cy.get('input[placeholder="Last Name"]');  }
    get phone() {return cy.get('input[id="phone"]');  }
    get email() {return cy.get('input[placeholder="Email Address"]');  }
    get countryCodeSearchBox() {return cy.get('input[placeholder="Postal Code"]');  }
    get termsCheckbox() {return cy.get('input[type="checkbox"]');  }
    get RegisterNowButton() {return cy.get('button._callToActionBtn_113zz_1'); }
    get subtotal() {return cy.contains('Sub Total').parent().find('span').last();}
    get tax() {return cy.contains('Estimated Tax').parent().find('span').last();}
    get total() {return cy.contains('Payment Due Today').parent().find('span').last();}

    
    open() {
        return super.open(routes.PHONEPLAN);
    }

    verifyItemInSummary(itemName) {
        this.checkoutSummaryComponent.getItemNames().should('contain.text', itemName);
    }

    fillPaymentInfo(user){
        this.FirstName.type(user.firstName);
        this.lastName.type(user.lastName);
        this.phone.type(user.phone);
        this.email.type(user.email);
        this.countryCodeSearchBox.type(user.postalCode);
    }
    

    // taxCalculationShouldBeCorrect(){
    //     function parseAmount(text) {
    //     return Number(text.replace(/[^0-9.]/g, ''));
    //   }
    // }


    AcceptTermsAndConditions(){
        this.termsCheckbox.check();
    }
    
    checkRegisterNowButtonDisabled(){
        this.RegisterNowButton.should('be.disabled');
    }

    checkRegisterNowButtonEnabled(){
        this.RegisterNowButton.should('not.be.disabled');
    }

    clickRegisterNow(){
        this.RegisterNowButton.click();
    }
} 

export default SummaryPage;
