import { Page , Locator } from "@playwright/test";

export class PaymentPage {
    private readonly ManualPaymentType: Locator;
    private readonly ContinueToReviewBtn: Locator;
    private readonly PlaceOrderBtn: Locator;
    private readonly OrderId: Locator;
    private readonly OrderDate: Locator;

    constructor(private readonly page: Page){
        this.ManualPaymentType = page.getByTestId('payment-method-radio').filter({ hasText: 'Manual Payment' });
        this.ContinueToReviewBtn = page.getByTestId('submit-payment-button');
        this.PlaceOrderBtn = page.getByTestId('place-order-button');
        this.OrderId = page.getByTestId('order-id');
        this.OrderDate = page.getByTestId('order-date');

    }

    async selectManualPayment(){
        await this.ManualPaymentType.click();
        await this.ContinueToReviewBtn.click();
        await this.page.waitForURL(/\/checkout\?step=review/);
    }
    
    async placeOrder(){
        await this.PlaceOrderBtn.click();
        await this.page.waitForURL(/\/checkout\?step=confirmation/);
    }

    async verifyOrderConfirmation(){
        await this.page.waitForSelector('h1:has-text("Your order was placed successfully.")');
        const orderId = await this.OrderId.textContent();
        const orderDate = await this.OrderDate.textContent();
        console.log(`Order ID: ${orderId}`);
        console.log(`Order Date: ${orderDate}`);
    }
}
