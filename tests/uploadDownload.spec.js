
const ExcelJs = require('exceljs');
const { test, expect } = require('@playwright/test');


async function writeExcelTest(searchText, replaceText, change, filePath) {
  const workbook = new ExcelJs.Workbook();
  await workbook.xlsx.readFile(filePath);

  const worksheet = workbook.getWorksheet('Sheet1');
  const output = readExcel(worksheet, searchText);

  // ✅ Safety check
  if (output.row === -1 || output.column === -1) {
    throw new Error("Text not found in Excel");
  }

  const cell = worksheet.getCell(
    output.row + change.rowChange,
    output.column + change.colChange
  );

  cell.value = replaceText;

  await workbook.xlsx.writeFile(filePath);
}

// Read Excel
function readExcel(worksheet, searchText) {
  let output = { row: -1, column: -1 };

  worksheet.eachRow((row, rowNumber) => {
    row.eachCell((cell, colNumber) => {
      if (cell.value === searchText) {
        output = { row: rowNumber, column: colNumber };
      }
    });
  });

  return output;
}

test('Upload download excel validation', async ({ page }) => {
  const textSearch = 'Mango';
  const updateValue = '350';

  await page.goto('https://rahulshettyacademy.com/upload-download-test/index.html');

  // ✅ Download and save to Windows path
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).click();
  const download = await downloadPromise;

  // ✅ Your Windows path (correct format)
  const filePath = 'D:/PlayWrite Automation/exceldownloadTest.xlsx';
  await download.saveAs(filePath);

  // ✅ Update Excel
  await writeExcelTest(textSearch, updateValue, { rowChange: 0, colChange: 2 }, filePath);

  // ✅ Upload file
  await page.locator('#fileinput').setInputFiles(filePath);

  // ✅ Better locator (fix unstable one)
  const row = page.locator('div[role="row"]').filter({
    has: page.locator('div[role="cell"]', { hasText: textSearch })
  });

  await expect(row.locator('div[role="cell"]').nth(3)).toContainText(updateValue);
});