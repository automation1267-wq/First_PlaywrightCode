const { test, expect } = require('@playwright/test');



test('Verify Calendar', async ({ page }) => {

   const CalendarMonth = "4";
   const CalendarDate = "16";
   const CalendarYear = "2027";
   const expectedDateList = [CalendarMonth,CalendarDate,CalendarYear];


   
 
   await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
   await page.locator(".react-date-picker__inputGroup").click();
   await page.locator(".react-calendar__navigation__label").click();
   await page.locator(".react-calendar__navigation__label").click();
   await page.getByText(CalendarYear).click();
   await page.locator(".react-calendar__year-view__months__month").nth(Number(CalendarMonth)-1).click();
   await page.locator("//abbr[text()='"+CalendarDate+"']").click();
   const input = page.locator(".react-date-picker__inputGroup__input");

   for(let i=0;i<expectedDateList.length;i++){

     const value  = await input.nth(i).inputValue();
     expect(value).toEqual(expectedDateList[i]);
     



   }


   



});



