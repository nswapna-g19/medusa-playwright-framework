import { Locator, Page } from '@playwright/test';
import { env } from '../config/env';




export class LoginPage{
    private readonly email: Locator;
    private readonly password: Locator;
    private readonly signInBtn: Locator;

    constructor (private readonly page:Page) {
        this.email = page.getByTestId('email-input');
        this.password = page.getByTestId('password-input');
        this.signInBtn = page.getByTestId('sign-in-button');
        
    }

    async open() {
    await this.page.goto(`/${env.country}`);}

    async login(shopperEmail: string, shopperPassword: string){
        await this.email.fill(shopperEmail);
        await this.password.fill(shopperPassword);
        await this.signInBtn.click();
        await this.page.waitForURL(`/${env.country}/account`);
    }

    // async navigateToStorefront(){
    //     await this.page.goto(`/${env.country}`);
    //     await this.page.waitForURL(`/${env.country}`);
    // }
  

}