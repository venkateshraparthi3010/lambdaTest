import { expect, Page } from '@playwright/test'
import { commonLocators } from '../utils/commonLoctars';

export class formSubmit extends commonLocators {
    constructor(private page: Page) {
        super();
        this.page = page;
    }
    async selectFromDropDown(text: string) {
        await this.page.selectOption('select[name="country"]', { label: text });
    }
    async validateForm(successMessage: string) {
        await this.page.locator(commonLocators.formSubmit).click();
        await this.page.waitForLoadState('load')
        await this.page.locator('#name').fill('venkatesh')
        await this.page.locator(commonLocators.email).fill('venkatesh.raparthi.30@gmail.com')
        await this.page.locator(commonLocators.password).fill('venkatesh@123')
        await this.page.locator(commonLocators.company).fill('evernorth')
        await this.page.locator(commonLocators.website).fill('lambdatest.com')
        await this.selectFromDropDown('United States');
        await this.page.locator(commonLocators.city).fill('hyderabad')
        await this.page.locator(commonLocators.address1).fill('miyapur')
        await this.page.locator(commonLocators.address2).fill('cherkuthota colony')
        await this.page.locator(commonLocators.state).fill('telangana')
        await this.page.locator(commonLocators.zipcode).fill('500035')
        await this.page.locator(commonLocators.submit).click();
        await this.page.waitForLoadState('load')
        expect(await this.page.locator(commonLocators.successMessage).textContent()).toBe(successMessage)
    }
}