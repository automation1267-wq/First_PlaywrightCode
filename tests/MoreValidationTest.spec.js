const { test, expect } = require('@playwright/test');
//const path = require('node:path');


//test.describe.configure({mode:'parallel'});
test.describe.configure({mode:'serial'});


test('@Web Verify Validation', async ({ page }) => {

   


   
 
   await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
  // await page.goto("https://www.google.com/");

   //await page.goBack();
   //await page.goForward();

     await expect(page.locator("#displayed-text")).toBeVisible();
     await page.locator("#hide-textbox").click();

     await expect(page.locator("#displayed-text")).toBeHidden();

     page.on('dialog',dialog => dialog.accept());

     await page.locator("#confirmbtn").click();

     await page.locator("#mousehover").hover();

     await page.getByText("Top").click();

     const framePage =  page.frameLocator("#courses-iframe");

     await framePage.locator("li a[href*='lifetime-access']:visible").click();
    const txt = await framePage.locator(".text h2").textContent();

    console.log(txt.split(" ")[1]);



});


test("Screenshot and visual comparision", async({page})=>{

 await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
     await expect(page.locator("#displayed-text")).toBeVisible();
     await page.locator("#displayed-text").screenshot({path: 'particualerScreenshot.png'});
     await page.locator("#hide-textbox").click();
     await page.screenshot({path: 'screenshot.png'});

     await expect(page.locator("#displayed-text")).toBeHidden();

});


test("visual ", async({page})=>{

 await page.goto("https://www.flightaware.com/");
 expect(await page.screenshot()).toMatchSnapshot('landing.png');


});


