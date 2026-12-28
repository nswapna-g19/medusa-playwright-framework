import { Locator, Page , expect } from "@playwright/test";
import { env } from "../config/env";
import { Address } from "../testdata";

export class CheckoutPage {
    private readonly FirstName : Locator;
    private readonly LastName : Locator;
    private readonly Address : Locator;
    private readonly PostalCode : Locator;
    private readonly City : Locator;
    private readonly CountrySelector : Locator;
    private readonly ShippingEmail : Locator;
    private readonly ContinueToDeliveryBtn : Locator;
    private readonly BillingCheckbox : Locator;
    
    constructor(private readonly page: Page){
        this.FirstName = page.getByTestId('shipping-first-name-input');
        this.LastName = page.getByTestId('shipping-last-name-input');
        this.Address = page.getByTestId('shipping-address-input');
        this.PostalCode = page.getByTestId('shipping-postal-code-input');
        this.City = page.getByTestId('shipping-city-input');
        this.CountrySelector = page.getByTestId('shipping-country-select');
        this.ShippingEmail = page.getByTestId('shipping-email-input');
        this.ContinueToDeliveryBtn = page.getByTestId('submit-address-button');
        this.BillingCheckbox = page.getByTestId('billing-address-checkbox');
    }

    async fillShippingAddress(firstName: string, lastName: string, address: string, postalCode: string, city: string, country: string, email: string){
        await this.FirstName.fill(firstName);
        await this.LastName.fill(lastName);
        await this.Address.fill(address);
        await this.PostalCode.fill(postalCode);
        await this.City.fill(city);
        await this.CountrySelector.selectOption(country);
        await this.ShippingEmail.fill(email);
        await this.BillingCheckbox.check();
        await expect(this.BillingCheckbox).toBeChecked();
        await this.ContinueToDeliveryBtn.click();
        await this.page.waitForURL(/\/checkout\?step=delivery/);
    }
}