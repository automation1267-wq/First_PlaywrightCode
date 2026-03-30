const { test, expect } = require('@playwright/test');
const { request } = require('node:http');

test.only('Browser PlayWright test', async ({ browser }) => {
  const context = await browser.newContext();
  const page = await context.newPage();
  //page.route('**/*.css',route=>route.abort());

  //page.route('**{jpg,png,jpeg}',route=>route.abort());
  const userName = page.locator('#username');
  const signInBtn = page.locator('#signInBtn');
  const cardTitle = page.locator(".card-body a");

  page.on('request',request=> console.log(request.url()));
  page.off('response', response=> console.log(response.url(), response.status()));

  await page.goto("https://rahulshettyacademy.com/loginpagePractise/");

  console.log(await page.title());

  await userName.type("rahulshetty");
  await page.locator("[id='password']").type("Learning@830$3mK2");
  await signInBtn.click();
  console.log(await page.locator("[style='display: block;']").textContent());
  await expect(page.locator("[style='display: block;']")).toContainText("Incorrect");

  await userName.fill("");
  await userName.fill("rahulshettyacademy");
  await signInBtn.click();
  console.log(await cardTitle.first().textContent());
  console.log(await cardTitle.nth(1).textContent());

  const allCardTitle = await cardTitle.allTextContents();
  console.log(allCardTitle);


});

test('Page PlayWright test', async ({ page }) => {
  await page.goto("https://google.com");
  console.log(await page.title());
  await expect(page).toHaveTitle("Google");
});