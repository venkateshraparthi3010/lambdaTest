import { expect, Page } from '@playwright/test'
import { commonLocators } from '../utils/commonLoctars';

export class DrapAndDrop extends commonLocators {
    constructor(private page: Page) {
        super();
        this.page = page;
    }

    async validateDrapAndDrop() {
        await this.page.locator(commonLocators.drapAndDrop).click();
        await this.page.waitForLoadState('load');
        expect(await this.page.locator(commonLocators.outputRange).textContent()).toBe('15')
        const Locator = this.page.locator(commonLocators.range)
        await this.page.locator(commonLocators.range).scrollIntoViewIfNeeded()
        const slider = this.page.locator(commonLocators.inputRange)
        const output = this.page.locator(commonLocators.outputRange)
        const startValue = 15;
        const endValue = 95;

        await expect(output).toHaveText('15');



        const box = await slider.boundingBox();
        if (!box) throw new Error('Slider not found');

        const [min, max] = await slider.evaluate((el) => {
            const input = el as HTMLInputElement;
            return [Number(input.min), Number(input.max)];
        });

        const valueToX = (val: number) => box.x + ((val - min) / (max - min)) * box.width;
        const y = box.y + box.height / 2;
        const startX = valueToX(startValue);
        const endX = valueToX(endValue - 1.45);
        await this.page.mouse.move(startX, y);
        await this.page.mouse.down();
        await this.page.mouse.move(endX, y, { steps: 23 });
        await this.page.mouse.up();

        await slider.evaluate((el, val) => {
            const input = el as HTMLInputElement;
            input.value = String(val);
            input.dispatchEvent(new Event('input', { bubbles: true }));
            input.dispatchEvent(new Event('change', { bubbles: true }));
        }, endValue);
    }
}