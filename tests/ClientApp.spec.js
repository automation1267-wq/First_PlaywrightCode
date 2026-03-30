const { test, expect } = require('@playwright/test');
const { text } = require('node:stream/consumers');

// ============================================
// Constants - Test Data
// ============================================
const TEST_URL = "https://www.rahulshettyacademy.com/client/";
const TEST_EMAIL = "shyamreddy@gmail.com";
const TEST_PASSWORD = "Test@123";

// ============================================
// Constants - Selectors
// ============================================
const SELECTORS = {
  userEmail: "#userEmail",
  userPassword: "#userPassword",
  loginBtn: "#login",
  productCard: ".card-body b",
};

// ============================================
// Helper Functions
// ============================================

/**
 * Helper function to perform user login
 * @param {Page} page - Playwright page object
 * @param {string} email - User email
 * @param {string} password - User password
 */
async function loginUser(page, email, password) {
  await page.locator(SELECTORS.userEmail).fill(email);
  await page.locator(SELECTORS.userPassword).fill(password);
  await page.locator(SELECTORS.loginBtn).click();
  await page.waitForLoadState('networkidle');
}

// ============================================
// Tests
// ============================================

test('Verify Home Page Products', async ({page})=> {
  // Navigate to application
  await page.goto(TEST_URL);
  
  // Perform login
  await loginUser(page, TEST_EMAIL, TEST_PASSWORD);
  
  // Wait for products to load
  await page.locator(SELECTORS.productCard).first().waitFor({ state: 'visible' });
  
  // Retrieve all product names
  const allProductNames = await page.locator(SELECTORS.productCard).allTextContents();
  
  // Verify products are loaded
  expect(allProductNames).toBeDefined();
  expect(allProductNames.length).toBeGreaterThan(0);
  
  console.log("Loaded Products:", allProductNames);
});


test('Verify E2E Test', async ({ page }) => {
   const email = TEST_EMAIL;
   const productName = 'ZARA COAT 3';
   const products = page.locator(".card-body");
   
   // Navigate to application
   await page.goto("https://rahulshettyacademy.com/client");
   
   // Perform login
   await loginUser(page, email, TEST_PASSWORD);
   
   // Retrieve all products
   await page.locator(SELECTORS.productCard).first().waitFor();
   const titles = await page.locator(SELECTORS.productCard).allTextContents();
   console.log("Available Products:", titles); 
   
   // Find and add product to cart
   const count = await products.count();
   for (let i = 0; i < count; ++i) {
      if (await products.nth(i).locator("b").textContent() === productName) {
         await products.nth(i).locator("text= Add To Cart").click();
         break;
      }
   }
 
   // Navigate to cart
   await page.locator("[routerlink*='cart']").click();
   
   // Verify product in cart
   await page.locator("div li").first().waitFor();
   const bool = await page.locator("h3:has-text('ZARA COAT 3')").isVisible();
   expect(bool).toBeTruthy();
   
   // Proceed to checkout
   await page.locator("text=Checkout").click();
 
   // Select country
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
 
   // Verify email and place order
   expect(page.locator(".user__name [type='text']").first()).toHaveText(email);
   await page.locator(".action__submit").click();
   await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
   
   // Extract order ID
   const orderId = await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
   console.log("Order ID:", orderId);
 
   // Verify order in order history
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



test('Verify Dynamic Locaters', async ({ page }) => {
   // Navigate to practice form
   await page.goto("https://rahulshettyacademy.com/angularpractice/");
   
   // Fill form fields
   await page.getByLabel("Check me out if you Love IceCreams!").click();
   await page.getByLabel("Employed").check();
   await page.getByLabel("Gender").selectOption("Female");
   await page.getByPlaceholder("Password").fill("Test@123");
   
   // Submit form
   await page.getByRole("button", { name: 'Submit' }).click();
   
   // Verify success message
   const isDisplayed = await page.getByText("Success! The Form has been submitted successfully!.").isVisible();
   expect(isDisplayed).toBeTruthy();
   
   // Navigate to shop
   await page.getByRole("link", { name: "Shop" }).click();
   
   // Add Samsung Note 8 to cart
   await page.locator("app-card").filter({ hasText: "Samsung Note 8" }).getByRole("button").click();
});



