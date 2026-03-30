const { When, Then, Given } = require('@cucumber/cucumber');
const { POMManager } = require('../../pageobjects/POMManager');
const { chromium, expect } = require('@playwright/test');

Given('a login to Ecommerce Application with {string} and {string}', { timeout: 100 * 1000 }, async function (userName, password) {


    this.email = userName;

    const loginPage = this.pomManager.getLogin();
    await loginPage.goTo();
    await loginPage.validLoginPage(userName, password);
});


When('Add {string} to cart', async function (productName) {

    this.dashboardPage = this.pomManager.getDashboard();
    await this.dashboardPage.searchProducts(productName);
    await this.dashboardPage.navigateToAddToCart();
});


Then('verify {string} is displayed in the cart', async function (productName) {

    await this.page.locator("div li").first().waitFor();
    const bool = await this.page.locator(`h3:has-text("${productName}")`).isVisible();
    expect(bool).toBeTruthy();

    await this.page.locator("text=Checkout").click();
});


When('enter valid details and place the Order', async function () {

    await this.page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });

    const dropdown = this.page.locator(".ta-results");
    await dropdown.waitFor();

    const optionsCount = await dropdown.locator("button").count();

    for (let i = 0; i < optionsCount; ++i) {
        const text = await dropdown.locator("button").nth(i).textContent();
        if (text.trim() === "India") {
            await dropdown.locator("button").nth(i).click();
            break;
        }
    }

    await expect(this.page.locator(".user__name [type='text']").first())
        .toHaveText(this.email);

    await this.page.locator(".action__submit").click();
});


Given('a login to Ecommerce2 Application with {string} and {string}', async function (username, password) {
    const userName = this.page.locator('#username');
    const signInBtn = this.page.locator('#signInBtn');

    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    console.log(await this.page.title());

    await userName.type(username);
    await this.page.locator("[id='password']").type(password);
    await signInBtn.click();

});

Then('verify Error message is displayed', async function () {
    console.log(await this.page.locator("[style='display: block;']").textContent());
    await expect(this.page.locator("[style='display: block;']")).toContainText("Incorrect");

});