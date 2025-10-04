const {test, expect} = require('@playwright/test') //importing test and expect from playwright test
const LoginPage = require('../pages/loginpage') //importing class
const HomePage = require('../pages/Homepage') 

test('Login to application using POM', async ({page}) => { //test function
    await page.goto("https://freelance-learn-automation.vercel.app/login") //navigating to url

    //create object of login page
    const loginPage = new LoginPage(page)

    await loginPage.loginToApplication() //calling method

    const homePage = new HomePage(page) //create object of homepage
    
    await homePage.logoutfromapplication() //calling method


});