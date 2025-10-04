const {test, expect} = require('@playwright/test')

test('screensize', async ({page}) => {
    await page.goto("https://www.amazon.in/")

    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)

})