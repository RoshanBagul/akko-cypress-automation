import CheckoutSummaryComponent from "../components/CheckoutSummaryComponent";

class BasePage {
    constructor() {
        this.checkoutSummaryComponent = new CheckoutSummaryComponent();
    }

    open(path){
    
        cy.visit(path);
    }

}

export default BasePage;
