import { chromium, expect } from '@playwright/test';
import { test } from '../fixtues/base'
test('Validate user message', async ({ page, simple, baseURL }) => {
    await page.goto(`${baseURL}`)
    const userMessage = 'Welcome to LambdaTest'
    await simple.validateUserMessage(userMessage)
})
test('validate drap and drop sliders', async ({ page, draganddrop, baseURL }) => {


    await page.goto(`${baseURL}`)
    await draganddrop.validateDrapAndDrop();
})
test('validate input form', async ({ page, baseURL, formsubmit }) => {
    await page.goto(`${baseURL}`)
    const successMessage = 'Thanks for contacting us, we will get back to you shortly.'
    await formsubmit.validateForm(successMessage)

})