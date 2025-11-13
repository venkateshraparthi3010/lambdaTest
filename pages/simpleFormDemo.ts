import { expect, Page } from '@playwright/test'
import { commonLocators } from '../utils/commonLoctars';

export class simpleForm extends commonLocators {
    constructor(private page: Page) {
        super();
        this.page = page;
    }

    async validateUserMessage(userMessage: string) {
        await this.page.locator(commonLocators.sampleFormDemo).click();
        await this.page.waitForLoadState('load');
        expect(this.page.url()).toContain('simple-form-demo');
        await this.page.getByPlaceholder('Please enter your Message').fill(userMessage);
        await this.page.locator('#showInput').click();
        expect(await this.page.locator('#user-message p').nth(0).textContent()).toBe(userMessage)
    }
}