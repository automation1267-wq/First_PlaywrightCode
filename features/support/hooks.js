const { POMManager } = require('../../pageobjects/POMManager');
const { chromium, expect } = require('@playwright/test');
const { Before, After,BeforeStep,AfterStep,Status } = require('@cucumber/cucumber');





Before(async function () {
 
    this.browser = await chromium.launch({headless:false});
    this.context = await this.browser.newContext();
    this.page = await this.context.newPage();

    this.pomManager = new POMManager(this.page);
});





BeforeStep( function () {
});

AfterStep(async function ({result}) {

    if(result.status===Status.FAILED){
        await this.page.screenshot({path: "screenshot1.png"});
    }
 
});



After(async function () {
  console.log("I am last to execute.");
  await this.browser.close();
});
