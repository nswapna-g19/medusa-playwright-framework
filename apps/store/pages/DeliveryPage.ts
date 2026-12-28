import { Page , Locator } from "@playwright/test";

export class DeliveryPage {
    private readonly standardShippingMethod: Locator;
    private readonly continueToPaymentBtn: Locator;

    constructor(private readonly page: Page){
        this.standardShippingMethod = page.getByTestId('delivery-option-radio').filter({ hasText: 'Standard Shipping' });
        this.continueToPaymentBtn = page.getByTestId('submit-delivery-option-button');
    }

    async selectStandardShippingMethod(){
        await this.standardShippingMethod.click();
        await this.continueToPaymentBtn.click();
        await this.page.waitForURL(/\/checkout\?step=payment/);
    }
}