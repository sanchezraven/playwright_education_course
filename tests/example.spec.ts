import {test, expect} from '@playwright/test'

test("Simple basic test", async({page}) => {
    await page.goto("https://www.example.com")
    const pageP = await page.locator("p")
    await expect(pageP).toContainText("This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.")
})