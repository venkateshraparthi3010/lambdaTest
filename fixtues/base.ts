import { test as baseTest, chromium } from '@playwright/test'
import { simpleForm } from '../pages/simpleFormDemo';
import { DrapAndDrop } from '../pages/drapanddrop';
import { formSubmit } from '../pages/formSubmit';


const capabilities = {
    'browserName': 'Chrome', // Browsers allowed: `Chrome`, `MicrosoftEdge`, `pw-chromium`, `pw-firefox` and `pw-webkit`
    'browserVersion': 'latest',
    'LT:Options': {
        'platform': 'Windows 10',
        'build': 'Playwright Single Build',
        'name': 'Playwright Sample Test',
        'user': 'venkatesh.raparthi.30',
        'accessKey': 'eYRDtDAqYeuncmi5oAAtIOG7omnG8izPkItRx1dbkt0xJeWUbc',
        'network': true,
        'video': true,
        'console': true,
        'tunnel': false,
        'tunnelName': '',
        'geoLocation': '',
    }
}
type pages = {
    simple: simpleForm
    draganddrop: DrapAndDrop
    formsubmit: formSubmit
}
export const test = baseTest.extend<pages>({
    page: async ({ }, use) => {
        const browser = await chromium.connect(`wss://cdp.lambdatest.com/playwright?capabilities=${encodeURIComponent(JSON.stringify(capabilities))}`)
        const context = await browser.newContext();
        const ltpage = await context.newPage();
        await use(ltpage)
        await ltpage.close()
        await context.close();
        await browser.close();
    },
    simple: async ({ page }, use) => {
        await use(new simpleForm(page));
    },
    draganddrop: async ({ page }, use) => {
        await use(new DrapAndDrop(page))
    },
    formsubmit: async ({ page }, use) => {
        await use(new formSubmit(page))
    }
})