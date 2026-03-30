const { test, expect } = require('@playwright/test');
const { text } = require('node:stream/consumers');
const { POMManager } = require('../pageobjects/POMManager');
const dataSet = JSON.parse(JSON.stringify(require("../Utils/placeorderTestData.json")));
const {customtest} = require('../Utils/test-base');



for (const data of dataSet) {
    test(`Verify E2E Test ${data.productName}`, async ({ page }) => {
        const pomManager = new POMManager(page);

        const products = page.locator(".card-body");
        const loginPage = pomManager.getLogin();
        await loginPage.goTo();
        await loginPage.validLoginPage(data.email, data.password);

        const dashboardPage = pomManager.getDashboard();
        await dashboardPage.searchProducts(data.productName);
        await dashboardPage.navigateToAddToCart();





        //await page.pause();

        await page.locator("div li").first().waitFor();
        const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
        expect(bool).toBeTruthy();
        await page.locator("text=Checkout").click();

        await page.locator("[placeholder*='Country']").pressSequentially("ind", { delay: 150 });
        const dropdown = page.locator(".ta-results");
        await dropdown.waitFor();
        const optionsCount = await dropdown.locator("button").count();
        for (let i = 0; i < optionsCount; ++i) {
            const text = await dropdown.locator("button").nth(i).textContent();
            if (text === " India") {
                await dropdown.locator("button").nth(i).click();
                break;
            }
        }

        expect(page.locator(".user__name [type='text']").first()).toHaveText(data.email);
        await page.locator(".action__submit").click();
        await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
        const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log(orderId);

        await page.locator("button[routerlink*='myorders']").click();
        await page.locator("tbody").waitFor();
        const rows = await page.locator("tbody tr");


        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId = await rows.nth(i).locator("th").textContent();
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }
        }
        const orderIdDetails = await page.locator(".col-text").textContent();
        expect(orderId.includes(orderIdDetails)).toBeTruthy();




    });

}


    customtest.only(`Verify Custom test`, async ({ page , testDataForOrder}) => {
        const pomManager = new POMManager(page);

        const products = page.locator(".card-body");
        const loginPage = pomManager.getLogin();
        await loginPage.goTo();
        await loginPage.validLoginPage(testDataForOrder.email, testDataForOrder.password);

        const dashboardPage = pomManager.getDashboard();
        await dashboardPage.searchProducts(testDataForOrder.productName);
        await dashboardPage.navigateToAddToCart();





        //await page.pause();




    });
