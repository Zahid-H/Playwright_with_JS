const {expect, test} = require('@playwright/test')

test("validate title", async function ({page}){
    await page.goto("https://www.amazon.in/")
})

test("validate logo", async function ({page}){
    await page.goto("https://www.amazon.in/")
    const logo = page.locator("#nav-logo-sprites")
    await expect(logo).toBeVisible()
})