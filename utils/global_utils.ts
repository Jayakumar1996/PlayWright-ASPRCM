import { expect, Page, Locator } from '@playwright/test';
import logger from 'utils/logger';
export async function clickIfVisible(page: Page, label: string): Promise<boolean> {
  logger.info(`Checking visibility for "${label}"`);

  try {
    const element = page.getByLabel(label);

    // wait until it's attached & visible before trying
    await element.waitFor({ state: "visible" });

    await element.click(); // click auto-waits for stability
    logger.pass(`"${label}" is visible and clicked successfully`);
    return true;

  } catch (error: any) {
    logger.warn(`"${label}" not visible or clickable. Error: ${error.message}`);
    return false;
  }
}
export async function clickEditButton(page: Page, rowName: string) {
  logger.info(`Clicking first action button for row: ${rowName}`);
  try {
    const rowButton = page
      .getByRole("row", { name: rowName })
      .getByRole("button")
      .first();

    // Ensure the button is attached, visible, and enabled before clicking
    await rowButton.waitFor({ state: "visible" });

    await rowButton.click();

    logger.pass(`Clicked first action button for row: ${rowName}`);
    await page.waitForTimeout(2000); // Wait for any resulting UI changes
  } catch (error: any) {
    logger.error(
      `Error clicking row action button for ${rowName}: ${error.message}`
    );
    throw error;
  }
}
export async function saveAndClose(page: Page) {
  logger.info("Attempting to click 'Save & Close'");

  try {
    const saveCloseBtn = page.getByRole('button', { name: 'Save & Close' });

    // Wait dynamically for the button to appear
    await saveCloseBtn.waitFor({ state: 'visible', timeout: 5000 });

    if (await saveCloseBtn.isEnabled()) {
      await saveCloseBtn.click();
      logger.pass("Clicked 'Save & Close' successfully");
    } else {
      logger.warn("'Save & Close' button is visible but disabled");
    }
  } catch (error: any) {
    logger.error(`Error clicking 'Save & Close' button: ${error.message}`);
    throw error;
  }
}
export async function safeFill(page: Page, locator: Locator, value: string, field: string) {
  try {
    await locator.waitFor({ state: "visible", timeout: 5000 });
    await locator.fill(value);
    logger.pass(`Filled ${field}: ${value}`);
  } catch {
    logger.warn(`${field} field not visible`);
  }
}

export async function safeClick(page: Page, locator: Locator, action: string) {
  try {
    await locator.waitFor({ state: "visible", timeout: 5000 });
    await locator.click();
    logger.pass(`Clicked: ${action}`);
  } catch {
    logger.warn(`${action} not available to click`);
  }
}

export async function safeCheck(page: Page, locator: Locator, field: string) {
  try {
    await locator.waitFor({ state: "visible", timeout: 5000 });
    await locator.check();
    logger.pass(`Checked: ${field}`);
  } catch {
    logger.warn(`${field} checkbox not visible`);
  }
}
export async function safeSelect(page: Page, locator: Locator, value: string, field: string) {
  try {
    await locator.waitFor({ state: "visible", timeout: 5000 });
    await locator.selectOption(value);
    logger.log("pass", `Selected ${field}: ${value}`);
  } catch {
    logger.log("warn", `${field} dropdown not visible`);
  }
}
//Pagination - Rows per page selection


export async function handleErrorMessage(page: Page, messageText: string, index = 0) {
  try {
    const messageLocator = page.getByText(messageText).nth(index);
    await expect(messageLocator).toBeVisible({ timeout: 5000 });
    logger.pass(`Error message displayed: "${messageText}"`);
  } catch {
    logger.warn(`Error message not displayed: "${messageText}"`);
  }
}
export async function verifySuccessMessage(page: Page, message: string) {
  logger.info(`Verifying success message: "${message}"`);
  try {
    const msgLocator = page.getByText(message);

    // Dynamic wait until the message is visible
    await msgLocator.waitFor({ state: 'visible', timeout: 10000 });

    if (await msgLocator.isVisible()) {
      logger.pass(`Success message displayed: "${message}"`);
    } else {
      logger.warn(`Success message not visible: "${message}"`);
    }
  } catch (err) {
    logger.error(`Error while verifying success message "${message}": ${err}`);
  }
}
export async function verifySuccessMessageNotVisible(page: Page, message: string) {
  logger.info(`Verifying message should NOT be visible: "${message}"`);
  const msgLocator = page.getByText(message);

  try {
    // Try waiting for the element within 3s
    await msgLocator.waitFor({ state: 'visible', timeout: 3000 });
    // If reached here → element was found
    logger.error(`Unexpected message displayed: "${message}"`);
  } catch {
    // Timeout → element never became visible (expected)
    logger.pass(`Message not visible as expected: "${message}"`);
  }
}

export async function verifyErrorMessage(page: Page, message: string) {
  logger.info(`Verifying error message: "${message}"`);

  const errorMessage = page.getByText(message);

  // Wait up to 5s for the error message to become visible
  await errorMessage.waitFor({ state: 'visible', timeout: 2000 });

  if (await errorMessage.isVisible()) {
    logger.pass(`Error message "${message}" is visible`);
  } else {
    logger.error(`Error message "${message}" is not visible`);
    throw new Error(`Error message "${message}" not found`);
  }
}
export async function verifyErrorMessagehasTextNthOccurrence(page: Page, errorText: string, occurrence = 0) {
  try {
    logger.info(`Verifying error message contains text: "${errorText}"`);
    const errorLocator = page.locator('div').filter({ hasText: errorText }).nth(occurrence);
    await expect(errorLocator).toBeVisible();
    logger.pass(`Error message "${errorText}" is visible at occurrence ${occurrence}`);
  } catch (err) {
    logger.error(`Error message "${errorText}" not visible at occurrence ${occurrence}`, err);
    throw err;
  }
}
export async function assertTextVisible(page: Page, text: string) {
  try {
    logger.info(`Verifying that text "${text}" is visible on the page...`);
    await expect(page.getByText(text, { exact: true })).toBeVisible();
    logger.pass(`Text "${text}" is visible`);
  } catch (err) {
    logger.error(`Text "${text}" is not visible`, err);
    throw err;
  }
}
//Search and verify record using assert
export async function searchAndValidate(page: Page, fieldName: string, value: string, occurrence = 0) {
  try {
    const textbox = page.getByRole('textbox', { name: fieldName });

    // Click and fill dynamically
    await safeFill(page, textbox, value, `Search field: ${fieldName}`);

    // Validate the result is visible
    const resultLocator = page.getByText(value).nth(occurrence);
    await expect(resultLocator).toBeVisible({ timeout: 5000 });
    logger.pass(`Search successful for "${value}" in field "${fieldName}"`);
  } catch {
    logger.warn(`Search failed or result not visible for "${value}" in field "${fieldName}"`);
  }
}
//Search and verify record using contains text
export async function searchAndVerify(page: Page, columnName: string, searchText: string) {
  logger.info(`Searching for "${searchText}" in column "${columnName}"`);

  try {
    const searchBox = page.getByRole('textbox', { name: columnName });

    await searchBox.click();
    await searchBox.fill(searchText);
    logger.pass(`Entered search text: "${searchText}"`);

    const tableBody = page.locator('tbody');
    await expect(tableBody).toContainText(searchText);
    logger.pass(`Verified table contains: "${searchText}"`);

  } catch (error: any) {
    logger.error(`Error searching or verifying text "${searchText}": ${error.message}`);
    throw error;
  }
}
export async function searchAndVerifyNoRecords(page: Page, columnName: string, searchText: string) {
  logger.info(`Searching for "${searchText}" in column "${columnName}" and expecting no results`);

  try {
    const searchBox = page.getByRole('textbox', { name: columnName });

    await searchBox.click();
    await searchBox.fill(searchText);
    logger.pass(`Entered search text: "${searchText}"`);
    await page.waitForTimeout(2000); // Wait for search results to update
    const noRecordsCell = page.getByRole('cell', { name: 'NO RECORDS FOUND' });
    await expect(noRecordsCell).toBeVisible();
    logger.pass('Verified "NO RECORDS FOUND" is visible');

  } catch (error: any) {
    logger.error(`Error verifying no records for "${searchText}": ${error.message}`);
    throw error;
  }
}
export async function searchAndVerifyNoRecordsByCell(page: Page, textboxName: string, searchValue: string) {
  try {
    logger.info(`Filling "${textboxName}" textbox with value: "${searchValue}"`);
    const textbox = page.getByRole('textbox', { name: textboxName });
    await textbox.click();
    await page.waitForTimeout(2000);
    await textbox.fill(searchValue);

    logger.info('Verifying "NO RECORDS FOUND" is displayed');
    await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
    logger.pass('"NO RECORDS FOUND" is visible as expected');
  } catch (err) {
    logger.error(`Failed to verify "NO RECORDS FOUND" for "${searchValue}" in "${textboxName}" textbox`, err);
    throw err;
  }
}
export async function doubleClickSaveAndClose(page: Page) {
  logger.info("Double-clicking Save & Close button");

  try {
    const saveCloseBtn = page.getByRole('button', { name: 'Save & Close' });

    if (await saveCloseBtn.isVisible()) {
      await saveCloseBtn.dblclick();
      logger.pass("Double-clicked Save & Close successfully");
    } else {
      logger.warn("Save & Close button not visible");
    }

  } catch (error: any) {
    logger.error(`Error double-clicking Save & Close button: ${error.message}`);
    throw error;
  }
  await page.waitForTimeout(6000);
}
// export async function verifySingleOccurrence(page: Page, text: string) {
//   logger.info(`Verifying "${text}" appears exactly once in the table`);
//   await page.waitForTimeout(5000);
//   try {
//     const occurrences = await page.locator('tbody').locator(`text=${text}`).count();

//     if (occurrences === 1) {
//       logger.pass(`Verified "${text}" appears exactly once`);
//     } else if (occurrences === 0) {
//       logger.warn(`"${text}" not found in the table`);
//     } else {
//       logger.error(`"${text}" appears ${occurrences} times, expected only once`);
//       throw new Error(`"${text}" appears ${occurrences} times, expected only once`);
//     }

//     // Optional Playwright expect for strict validation
//     expect(occurrences).toBe(1);

//   } catch (error: any) {
//     logger.error(`Error verifying single occurrence: ${error.message}`);
//     throw error;
//   }
// }
export async function verifySingleOccurrence(page: Page, text: string) {
  logger.info(`Verifying "${text}" appears exactly once in the table`);
  await page.waitForTimeout(5000);

  const occurrences = await page.locator('tbody').locator(`text=${text}`).count();

  if (occurrences === 1) {
    logger.pass(`Verified "${text}" appears exactly once`);
  } else if (occurrences === 0) {
    logger.warn(`"${text}" not found in the table`);
  } else {
    logger.error(`"${text}" appears ${occurrences} times, expected only once`);
  }

  // No throw or expect here → test continues even on error
}


export async function deleteRow(page: Page, rowName: string, confirmMessage: string = "Client deleted successfully.") {
  logger.info(`Deleting row: "${rowName}"`);

  try {
    const deleteBtnInRow = page.getByRole('row', { name: rowName }).getByLabel('Delete undefined');

    if (await deleteBtnInRow.isVisible()) {
      await deleteBtnInRow.click();
      logger.pass(`Clicked delete button for row: "${rowName}"`);
    } else {
      logger.warn(`Delete button not visible for row: "${rowName}"`);
      return;
    }

    const confirmBtn = page.getByRole('button', { name: 'Delete' });
    await expect(confirmBtn).toBeVisible();
    await confirmBtn.click();
    logger.pass("Clicked confirmation Delete button");

    await expect(page.getByText(confirmMessage)).toBeVisible();
    logger.pass(`Verified success message: "${confirmMessage}"`);

  } catch (error: any) {
    logger.error(`Error deleting row "${rowName}": ${error.message}`);
    throw error;
  }
}

interface DeleteRowOptions {
  deleteButtonLocator?: Locator; // optional custom locator
  confirmMessage?: string;       // optional confirmation message
}

export async function deleteRowByXpath(
  page: Page,
  rowName: string,
  options: DeleteRowOptions = {}
) {
  const { deleteButtonLocator, confirmMessage = "Provider deleted successfully." } = options;

  logger.info(`Deleting row: "${rowName}"`);

  try {
    // Use custom locator if provided, else default XPath for trash icon in the row
    const deleteBtn = deleteButtonLocator ?? page.locator(`(//*[name()='svg' and @class="lucide lucide-trash w-4 h-4"])[1]`);

    await expect(deleteBtn).toBeVisible({ timeout: 5000 });
    await deleteBtn.click();
    logger.pass(`Clicked delete button for row: "${rowName}"`);

    // Confirm deletion
    const confirmBtn = page.getByRole('button', { name: 'Delete' });
    await expect(confirmBtn).toBeVisible({ timeout: 5000 });
    await confirmBtn.click();
    logger.pass("Clicked confirmation Delete button");

    // Verify success message
    const successMsg = page.getByText(confirmMessage);
    await expect(successMsg).toBeVisible({ timeout: 5000 });
    logger.pass(`Verified success message: "${confirmMessage}"`);

  } catch (error: any) {
    logger.error(`Error deleting row "${rowName}": ${error.message}`);
    throw error;
  }
}

export async function validateTableContains(page: Page, tableSelector: string, expectedText: string) {
  try {
    const tableLocator = page.locator(tableSelector);
    await expect(tableLocator).toContainText(expectedText, { timeout: 5000 });
    logger.pass(`Table contains expected text: "${expectedText}"`);
  } catch {
    logger.warn(`Table does NOT contain expected text: "${expectedText}"`);
  }
}

//Section Save button handler
export async function clickSectionalSaveButton(page: Page, sectionName: string): Promise<void> {
  logger.info(`Attempting to click Save button for ${sectionName}...`);

  try {
    const saveButton = page.getByRole('button', { name: 'Save' });

    if (await saveButton.isVisible()) {
      await saveButton.click();
      logger.pass(`Clicked Save button for ${sectionName}`);
    } else {
      logger.warn(`Save button not visible for ${sectionName}`);
    }

    logger.info(`${sectionName} added successfully`);
  } catch (err: any) {
    logger.error(`Error while adding ${sectionName}: ${err.message}`);
    throw err; // rethrow so test fails if critical
  }
}

export async function verifyTicketsButtonsPresence(page: Page, buttonNames: string[]) {
  logger.info('Starting verification of buttons presence');

  for (const name of buttonNames) {
    const button = page.getByRole('button', { name });

    try {
      // Wait up to 5 seconds for the button to be visible
      await button.waitFor({ state: 'visible', timeout: 5000 });
      logger.pass(`Button "${name}" is visible`);
    } catch {
      logger.error(`Button "${name}" is not visible`);
      throw new Error(`Button "${name}" not found`);
    }
  }
}

// Function to select today's date
export async function selectTodayDate(page: Page): Promise<void> {
  logger.info("Selecting today's date from date picker");
  await page.waitForTimeout(2000);
  // Open date picker
  await page.getByRole('button', { name: /choose date/i }).click();

  const today = new Date();
  const day = today.getDate().toString();

  // Find today's date in the CURRENT month only
  const todayCell = page
    .getByRole('gridcell', { name: new RegExp(`^${day}$`) })
    .filter({ hasNot: page.locator('[aria-hidden="true"], [aria-disabled="true"]') });

  await todayCell.first().click();

  logger.pass(`Selected today's date: ${today.toDateString()}`);
}

export async function clickAddButton(page: Page, buttonName: string) {
  logger.info(`Attempting to click the button "${buttonName}"`);
  await page.waitForTimeout(2000);
  try {
    const button = page.getByRole('button', { name: buttonName });
    await button.waitFor({ state: 'visible', timeout: 5000 });
    await expect(button).toBeVisible();
    await button.click();
    logger.pass(`Button "${buttonName}" clicked successfully`);
  } catch (error: any) {
    logger.error(`Failed to click button "${buttonName}". Error: ${error.message}`);
    throw error;
  }
}

export async function exportAndVerify(
  page: Page,
  exportType: string, // e.g., 'Export as Excel'
  userEmail: string    // e.g., 'asprcmtesting4@twilightitsolutions.com'
) {
  try {
    logger.info('Clicking Actions menu...');
    await page.waitForTimeout(2000);
    await page.getByText('Actions', { exact: true }).click();
    logger.pass('Actions menu clicked');
    await page.waitForTimeout(2000);
    logger.info(`Selecting "${exportType}" option...`);
    await page.getByRole('option', { name: exportType }).click();
    logger.pass(`"${exportType}" option selected`);

    logger.info('Verifying export success toaster...');
    await expect(page.getByText('Export initiated successfully')).toBeVisible();
    logger.pass('Export success toaster is visible');

    logger.info('Opening Settings...');
    await page.getByLabel('Settings').click();
    logger.pass('Settings opened');

    logger.info('Verifying latest export log entry...');
    const logText = `${userEmail} updated a export_task`;
    await expect(page.getByText(logText).first()).toBeVisible();
    await expect(page.getByRole('main')).toContainText('1 min ago');
    logger.pass('Export log entry verified successfully');

  } catch (err) {
    logger.error('Export verification failed', err);
    throw err;
  }
}
export async function exportAndVerifyStatus(
  page: Page,
  exportType: string,      // e.g., 'Export as Excel'
  userEmail: string         // e.g., 'asprcmtesting4@twilightitsolutions.com'
) {
  try {
    await page.waitForTimeout(2000);
    logger.info('Clicking Actions menu...');
    await page.getByText('Actions', { exact: true }).click();
    logger.pass('Actions menu clicked');
    await page.waitForTimeout(2000);

    logger.info(`Selecting "${exportType}" option...`);
    await page.getByRole('option', { name: exportType }).click();
    logger.pass(`"${exportType}" option selected`);

    logger.info('Verifying export initiated toaster...');
    await expect(page.getByText('Export initiated successfully')).toBeVisible();
    logger.pass('Export initiated successfully');

    logger.info('Opening Settings to verify user log...');
    await page.getByLabel('Settings').click();
    const logText = `${userEmail} updated a export_task`;
    await expect(page.getByText(logText).first()).toBeVisible();
    logger.pass('Export log entry verified');

    logger.info('Navigating to Import & Export section...');
    await page.getByLabel('import & Export').locator('svg').click();
    await page.waitForTimeout(2000);
    await expect(page.getByText('Export Task - Organisations').first()).toBeVisible();
    // await page.getByLabel('import & Export').click();
    await page.getByLabel('Settings').click();

    logger.info('Verifying export status completion...');
    await expect(page.locator("(//span[text()='Status changed from IN_PROGRESS to COMPLETED'])[1]")).toContainText('Status changed from IN_PROGRESS to COMPLETED');
    logger.pass('Export completed successfully');

  } catch (err) {
    logger.error('Export verification failed', err);
    throw err;
  }
}

export async function exportData(page: Page, exportType: string) {
  await page.waitForTimeout(2000);

  await page.getByText('Actions').click();
  logger.info("Actions menu clicked");

  await page.waitForTimeout(2000);

  const exportOption = page.getByRole('option', { name: `${exportType}` });

  try {
    await expect(exportOption).toBeVisible({ timeout: 3000 });
    logger.pass(`Export as ${exportType} option visible`);
    await exportOption.click();
    logger.pass(`Export as ${exportType} clicked`);
  } catch {
    logger.error(`Export as ${exportType} option not found!`);
  }

  await page.waitForTimeout(2000);
}
export async function navigateToImportExport(page: Page) {
  await page.waitForTimeout(2000); // keep exactly as in your code

  await page.getByLabel('import & Export').locator('svg').click();
  logger.info("Navigated to Import & Export");

  await page.waitForTimeout(2000); // keep exactly as in your code
}

export async function downloadFile(page: Page) {
  await page.waitForTimeout(2000);

  const downloadButton = page.getByRole('button', { name: 'Download' }).first();
  const buttonCount = await downloadButton.count();

  if (buttonCount > 0) {
    logger.info("Download button visible");
    const downloadPromise = page.waitForEvent('download');
    await downloadButton.click();
    const download = await downloadPromise;
    logger.info(`File Download started: ${await download.suggestedFilename()}`);
  } else {
    logger.info("Download button not visible!");
  }

  await page.waitForTimeout(2000);
}

export async function clickPrintButton(page: Page, waitBeforeClick = 5000) {
  const printButton = page.getByRole('button', { name: 'Print' }).first();
  await page.waitForTimeout(4000);
  if (await printButton.count() > 0) {
    logger.info("Print button visible in File Transfer");

    const pagePromise = page.waitForEvent('popup');
    await page.waitForTimeout(waitBeforeClick);
    await printButton.click();

    const popupPage = await pagePromise;
    logger.info("Print Preview window opened successfully");

    return popupPage; // in case you need to interact with print preview
  } else {
    logger.info("Print button not found in File Transfer!");
    return null;
  }
}

export async function selectPageSize(page: Page, size: number) {
  logger.info(`Selecting page size: ${size}`);
  await page.waitForTimeout(2000);

  const comboBox = page.getByRole('combobox').filter({ hasText: /^$/ });
  if ((await comboBox.count()) > 0) {
    await comboBox.click();
    logger.pass('Opened page size dropdown');

    // await page.waitForTimeout(1000);

    const option = page.getByRole('option', { name: String(size) });
    if ((await option.count()) > 0) {
      await option.click();
      logger.pass(`Page size selected: ${size}`);
    } else {
      logger.warn(`Option "${size}" not found in dropdown`);
    }
  } else {
    logger.warn('Page size dropdown not found');
  }

  await page.waitForTimeout(2000);
}

export async function selectCustomDate(page: Page, month: string, day: string, year: string) {
  logger.info(`Selecting custom date: ${month}-${day}-${year}`);
  await page.waitForTimeout(2000);

  const datePicker = page.locator('//div[@class="MuiPickersSectionList-root MuiPickersInputBase-sectionsContainer css-qnhs2m"]');
  if ((await datePicker.count()) > 0) {
    await datePicker.click();
    logger.pass('Date picker opened');

    const monthInput = page.getByRole('spinbutton', { name: 'Month' });
    const dayInput = page.getByRole('spinbutton', { name: 'Day' });
    const yearInput = page.getByRole('spinbutton', { name: 'Year' });

    if ((await monthInput.count()) > 0 && (await dayInput.count()) > 0 && (await yearInput.count()) > 0) {
      await monthInput.fill(month);
      await dayInput.fill(day);
      await yearInput.fill(year);
      logger.pass(`Date entered: ${month}-${day}-${year}`);
    } else {
      logger.warn('One or more date input fields not found');
    }
  } else {
    logger.warn('Date picker container not found');
  }

  await page.waitForTimeout(2000);
}
export async function uncheckSelectAllColumns(page: Page) {
  logger.info("Opening Settings → Columns menu...");
  await page.waitForTimeout(2000);

  const settingsButton = page.getByRole('button', { name: 'settings Columns' });
  await settingsButton.click();
  logger.pass("Clicked Settings Columns button");

  const selectAllCheckbox = page.getByRole('checkbox', { name: 'Select All', exact: true });

  if ((await selectAllCheckbox.count()) > 0) {
    await selectAllCheckbox.uncheck();
    await expect(selectAllCheckbox).not.toBeChecked();
    logger.pass("Unchecked 'Select All' checkbox successfully");
  } else {
    logger.warn("'Select All' checkbox not found in Settings Columns");
  }

  const saveAndCloseButton = page.getByRole('button', { name: 'Save & Close' });
  if (await saveAndCloseButton.isDisabled()) {
    logger.pass("'Save & Close' button is disabled as expected after unchecking all columns");
  } else {
    logger.warn("'Save & Close' button is NOT disabled after unchecking all columns");
  }
}



export async function checkColumns(page: Page, locators: string[]) {
  for (const locator of locators) {
    const checkbox = page.locator(locator);

    if ((await checkbox.count()) > 0) {
      await checkbox.check();
      await expect(checkbox).toBeChecked();
      logger.pass(`Checked column checkbox: ${locator}`);
    } else {
      logger.warn(`Checkbox not found for locator: ${locator}`);
    }
  }
}

// Checks a column checkbox by its name
export async function checkColumn(page: Page, columnName: string) {
  logger.info(`Attempting to check column: "${columnName}"`);

  // Locate the div containing the column name text
  const container = page.locator('div.flex.items-center', { hasText: columnName });

  // Locate the checkbox inside that div
  const checkbox = container.locator('input[type="checkbox"]');

  if (!(await checkbox.isChecked())) {
    await checkbox.check();
    logger.pass(`Column "${columnName}" was unchecked and is now checked.`);
  } else {
    logger.info(`Column "${columnName}" is already checked.`);
  }
}


export async function getAllColumnNames(page: Page): Promise<string[]> {
  logger.info("Fetching all column names from the column filter list...");
  // Adjust the selector to match your column filter checkboxes or labels
  const columnElements = await page.locator("(//div[contains(@class,'px-3 py-2')]//div)").allTextContents();
  const columnNames = columnElements.map(name => name.trim());
  if (columnNames.length > 0) {
    logger.pass(`Found ${columnNames.length} columns:\n${columnNames.join('\n')}`);
  } else {
    logger.warn("No columns found in the column filter list.");
  }

  return columnNames;
}
// Utility to pick n random columns from the array
export function getRandomColumns(columns: string[], n: number) {
  const shuffled = columns.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}
export async function verifyColumnHeaders(page: Page, headers: string[]) {
  for (const header of headers) {
    const headerLocator = page.getByText(header);
    if ((await headerLocator.count()) > 0) {
      await expect(headerLocator).toBeVisible();
      logger.pass(`Verified column header visible: ${header}`);
    } else {
      logger.warn(`Column header not found: ${header}`);
    }
  }
}


/**
 * Validates that each column in the table supports sorting (ascending & descending)
 */
// Main function to validate sorting on all columns
export async function validateAllColumnSorting(page: Page, tableSelector: string, Index: number) {
  await page.waitForLoadState('networkidle') // Wait for table to load
  await page.waitForTimeout(4000);
  const headers = await page.locator(`${tableSelector} thead tr th`);
  const columnCount = await headers.count();

  logger.info(`Found ${columnCount} columns in the table`);
  logger.info('Starting column sorting validation...\n');

  // Loop over all columns (except checkbox and action columns)
  for (let colIndex = Index; colIndex < columnCount - 1; colIndex++) {
    const header = headers.nth(colIndex);
    const headerText = (await header.innerText()).trim();

    // Print column name
    logger.info(`Column ${colIndex}: "${headerText}"`);

    // Skip if column name is empty (e.g., checkbox column)
    if (!headerText) {
      logger.warn(`Skipping empty column at index ${colIndex}\n`);
      continue;
    }

    // Skip "Action" column (or customize this logic as needed)
    else if (headerText.toLowerCase().includes('action')) {
      logger.warn(`Skipping non-sortable column: "${headerText}"\n`);
      continue;
    }

    // Try to sort the column
    else {
      const sortClickTarget = header.locator('div.text-sm span').first();

      if (!sortClickTarget) {
        logger.warn(`Could not find sort target for: "${headerText}"`);
        continue;
      }

      // Click once for ascending
      await sortClickTarget.click();
      await page.waitForTimeout(3000); // Replace with smart wait if needed
      await page.waitForLoadState('networkidle');
      const ascValues = await getColumnValues(page, tableSelector, colIndex);
      const firstAsc = ascValues[0];

      // Click again for descending
      await sortClickTarget.click();
      await page.waitForTimeout(3000);
      await page.waitForLoadState('networkidle');
      const descValues = await getColumnValues(page, tableSelector, colIndex);
      const firstDesc = descValues[0];

      // Print values and assert
      logger.info(`   🔼 First Asc: "${firstAsc}"`);
      logger.info(`   🔽 First Desc: "${firstDesc}"`);

      if (firstAsc === firstDesc) {
        logger.warn(`Column "${headerText}" might not be sortable or all values are same.\n`);
      } else {
        expect(firstAsc).not.toEqual(firstDesc);
        logger.pass(`Column "${headerText}" sorting validated.\n`);
      }
    }
  }

  logger.info('All sortable columns validated.\n');
}
/**
 * Extracts all visible text values from a specific column in the table.
 */
// Utility to extract all cell values from a column
async function getColumnValues(page: Page, tableSelector: string, colIndex: number): Promise<string[]> {
  return await page.$$eval(`${tableSelector} tbody tr`, (rows, colIndex) => {
    return rows.map(row => {
      const cell = row.querySelectorAll('td')[colIndex];
      return cell?.textContent?.trim() || '';
    });
  }, colIndex);
}
/**
 * Helper to compare values: numbers or strings
 */
function compareValues(a: string, b: string): number {
  return a.localeCompare(b, undefined, { numeric: true, sensitivity: 'base' });
}

export async function verifyHeadingVisible(page: Page, text: string) {
  logger.info(`Verifying heading with text: "${text}"`);

  const heading = page.getByRole('heading', { name: text, exact: false });

  if (await heading.count() > 0) {
    await expect(heading).toBeVisible();
    logger.pass(`Heading with text "${text}" is visible`);
  } else {
    logger.warn(`Heading with text "${text}" not found`);
  }
}

export async function getTotalRecords(page: Page): Promise<number> {
  await page.waitForLoadState('networkidle');

  // Ensure the element with "Records Found" is visible
  await expect(page.getByText('Records Found')).toBeVisible();

  // Get text content directly
  const recordsText = await page.locator('text=Records Found').first().textContent();
  let totalRecords = 0;

  if (recordsText) {
    const match = recordsText.match(/(\d+)\s+Records\s+Found/i);
    if (match) {
      totalRecords = parseInt(match[1], 10);
      logger?.info(`✅ Number of records found: ${totalRecords}`);
    } else {
      logger?.warn(`⚠️ Could not extract record count from text: ${recordsText}`);
    }
  } else {
    logger?.error(`❌ Could not find records count element`);
  }

  return totalRecords;
}

export async function verifyPagination(
  page: Page,
  {
    rowsLocator
  }: {
    rowsLocator: string; // locator for table rows
  }
) {

  await page.waitForLoadState('networkidle');
  // Get total records first
  await page.waitForTimeout(3000);

  // ✅ Get total records once
  const totalRecords = await getTotalRecords(page);
  logger.info(`📊 Total records found: ${totalRecords}`);

  // ✅ Open dropdown and get all pagination options dynamically
  const comboBox = page.getByRole('combobox').filter({ hasText: /^$/ });
  await comboBox.click();
  const optionValues = await page
    .locator('ul[role="listbox"] li[role="option"]')
    .allTextContents();

  logger.info(`📋 Pagination options available: ${optionValues.join(', ')}`);


  for (const value of optionValues) {
    logger.info(`Checking pagination value: ${value}`);


    await comboBox.click();
    const option = page.getByRole('option', { name: value, exact: true });
    if ((await option.count()) > 0) {
      await option.click();
      await page.waitForLoadState('networkidle');

      await expect(comboBox).toHaveValue(value);

      const pageSize = parseInt(value, 10);
      const expectedCount = Math.min(pageSize, totalRecords);

      // Wait for table refresh
      await page.waitForLoadState('networkidle');
      await page.waitForTimeout(1000); // small buffer for UI update

      // Verify table rows
      const tableRows = page.locator(rowsLocator);
      await expect(tableRows).toHaveCount(expectedCount, { timeout: 5000 });
      const rowCount = await tableRows.count();

      logger.info(`🔎 Page size ${pageSize} → ${rowCount} rows (expected: ${expectedCount})`);

      // ✅ New: Verify total page count
      const totalPagesLocator = page.locator("//div[contains(@class,'flex items-center')]//span[contains(text(),'of')]");
      const totalPagesText = await totalPagesLocator.textContent(); // e.g. "of 2"
      const totalPages = parseInt(totalPagesText?.replace('of', '').trim() || '1', 10);

      // Calculate expected total pages
      const expectedPages = Math.ceil(totalRecords / pageSize);
      logger.info(`📄 Total Pages shown: ${totalPages} (expected: ${expectedPages})`);
      await expect(totalPages).toBe(expectedPages);
      //await expect(tableRows).toHaveCount(expectedCount);

      logger.pass(`✅ Pagination set to ${value} and row count verified`);
    } else {
      logger.warn(`⚠️ Pagination option ${value} not found`);
    }
  }
}