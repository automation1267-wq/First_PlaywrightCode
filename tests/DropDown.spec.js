const { test, expect } = require('@playwright/test');
const { promises } = require('node:dns');

test('Browser PlayWright test', async ({browser}) =>
{
  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator('#username');
  const signInBtn =  page.locator('#signInBtn');
  const cardTitle = page.locator(".card-body a");

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  console.log(await page.title());

     await userName.type("rahulshetty");
     await page.locator("[id='password']").type("rahulshettyacademy");

     await signInBtn.click();
    
    console.log(await cardTitle.first().textContent());
    console.log(await cardTitle.nth(1).textContent());

     const allCardTitle =  await cardTitle.allTextContents();
     console.log(allCardTitle);
     

});


test('Dropdown PlayWright test', async ({page}) =>
{
  //const context = await browser.newContext();
 // const page = await context.newPage();
   await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

    const userName = page.locator('#username');
    const signInBtn =  page.locator('#signInBtn');
    const DocumentLink = page.locator("[href*='documents-request']");
 // const cardTitle = page.locator(".card-body a");

    await page.locator("span[class='checkmark']").last().click();

    await page.locator("#okayBtn").click();  

  const dropDown = page.locator("select.form-control");


 // console.log(await page.title());

  //   await userName.type("rahulshetty");
  //   await page.locator("[id='password']").type("rahulshettyacademy");
   await  dropDown.selectOption("Consultant");

      console.log(await page.locator("span[class='checkmark']").last().isChecked());
      await expect(page.locator("span[class='checkmark']").last()).toBeChecked();

      await page.locator("#terms").click();
         await expect(page.locator("#terms")).toBeChecked();
        await page.locator("#terms").uncheck();
       expect(await page.locator("#terms").isChecked()).toBeFalsy();
      await expect(DocumentLink).toHaveAttribute("class","blinkingText");








   //  await signInBtn.click();
    
  //  console.log(await cardTitle.first().textContent());
   // console.log(await cardTitle.nth(1).textContent());

    // const allCardTitle =  await cardTitle.allTextContents();
    // console.log(allCardTitle);
     

});


test('Multiple Window Handle', async ({ browser }) => {

  const context = await browser.newContext();
  const page = await context.newPage();
  const userName = page.locator('#username');

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  const documentLink = page.locator("[href*='documents-request']");

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    documentLink.click()
  ]);

  const text = await newPage.locator(".red").textContent();

  const arrayText = text.split("@");
  const domain = arrayText[1].split(" ")[0];

  // fill username
  await userName.fill(domain);

  console.log(await userName.inputValue());

});




test('Page PlayWright test', async ({page}) =>
{
  await page.goto("https://google.com");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});