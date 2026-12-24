import {test, expect} from '@playwright/test'

test("Simple basic test", async({page}) => {
    await page.goto("https://www.example.com")
    const pageP = await page.locator('p[lang="en"]')
    await expect(pageP).toContainText("This domain is for use in documentation examples without needing permission. This is not a service; avoid relying on it for testing and monitoring purposes.")
})

test("Clicking on elements", async({page}) =>{
    await page.goto("https://dribbble.com/tags/login-form")
    await page.click('text=Log in')
    await page.locator('button[type="submit"]').nth(1).click()

    const errorMessage = await page.locator(".validation-error")
    await expect(errorMessage).toContainText("Please enter an email address or username")
})

test("Inputs", async({page}) =>{
    await page.goto("https://dribbble.com/tags/login-form")
    await page.click('text=Log in')
    await page.locator('input[name="login"]').fill("user")
    await page.locator('button[type="submit"]').nth(1).click()

    const errorMessage = await page.locator(".server-message")
    await expect(errorMessage).toContainText("No account found with that username.")
})

test("Assertions", async({page}) =>{
    await page.goto("https://www.example.com")
    await expect(page).toHaveTitle("Example Domain")

    const svg = await page.locator("svg")
    await expect(svg).toBeVisible()
})