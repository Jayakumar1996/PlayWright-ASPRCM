import { expect, Page } from '@playwright/test';
import logger from 'utils/logger';

export async function clickIfVisible(page, label: string) {
  logger.info(`Checking visibility for "${label}"`);

  try {
    const element = page.getByLabel(label);

    if (await element.isVisible()) {
      await element.click();
      logger.pass(`"${label}" is visible and clicked successfully`);
      return true;
    } else {
      logger.warn(`"${label}" is not visible on the page`);
      return false;
    }
  } catch (error) {
    logger.error(`Failed to click "${label}". Error: ${error}`);
    throw error;
  }
}

export async function clickLinkIfVisible(page, linkName: string) {
  logger.info(`Checking visibility for link: "${linkName}"`);

  try {
    const link = page.getByRole('link', { name: linkName });

    await expect(link).toBeVisible();
    await link.click();

    logger.pass(`Link "${linkName}" is visible and clicked successfully`);
    return true;
  } catch (error) {
    logger.error(`Failed to click link "${linkName}". Error: ${error}`);
    throw error;
  }
}

// Reusable helper for dropdown selection
export async function selectDropdownOption(page, comboLabel: string, optionName: string) {
  logger.info(`Selecting "${optionName}" from "${comboLabel}" dropdown`);

  try {
    const comboBox = page.getByRole('combobox', { name: comboLabel });
    await comboBox.click();

    const option = page.getByRole('option', { name: optionName, exact: true });
    await option.click();

    logger.pass(`Selected "${optionName}" from "${comboLabel}" dropdown`);
  } catch (error) {
    logger.error(`Failed to select "${optionName}" from "${comboLabel}" dropdown. Error: ${error}`);
    throw error;
  }
}

export async function clickButtonIfVisible(page, buttonName: string, timeout: number = 2000) {
  logger.info(`Checking visibility for button: "${buttonName}"`);

  try {
    const button = page.getByRole('button', { name: buttonName });

    await expect(button).toBeVisible();
    await button.click();
    logger.pass(`Button "${buttonName}" is visible and clicked successfully`);

    // Wait after click for UI/network to settle (replace fixed wait)
    await page.waitForTimeout(timeout); // can adjust timeout or replace with waitForSelector for better robustness

    return true;
  } catch (error) {
    logger.warn(`Button "${buttonName}" is not visible or clickable`);
    return false;
  }
}

export async function verifyGridValues(page, expectedValues: string[]) {
  logger.info(`Verifying grid contains expected values: ${expectedValues.join(', ')}`);

  try {
    const tableBody = page.locator('tbody');

    if (!(await tableBody.isVisible())) {
      logger.warn('Table body is not visible; skipping verification');
      return false;
    }

    for (const value of expectedValues) {
      await expect(tableBody).toContainText(value);
      logger.pass(`Verified "${value}" is displayed in the grid`);
    }

    return true;
  } catch (error) {
    logger.error(`Grid verification failed: ${error}`);
    throw error;
  }
}

export async function searchProcessAndVerifyGrid(page, processName: string, expectedValues: string[]) {
  try {
    logger.info(`Starting search for process: "${processName}"`);

    // Wait before starting (as in your original code)
    await page.waitForTimeout(2000);

    const processTextbox = page.getByRole('textbox', { name: 'Process' });
    await processTextbox.click();
    await processTextbox.fill(processName);
    logger.pass(`Entered "${processName}" in Process textbox`);

    // Verify table values
    const tableBody = page.locator('tbody');
    for (const value of expectedValues) {
      await expect(tableBody).toContainText(value);
      logger.pass(`Verified "${value}" is displayed in the grid`);
    }

    // Wait after verification (as in original code)
    await page.waitForTimeout(5000);
  } catch (error) {
    logger.error(`Search for process "${processName}" and grid verification failed: ${error}`);
    throw error;
  }
}
export async function fillProcessTextbox(page, value: string) {
  try {
    const processTextbox = page.getByRole('textbox', { name: 'Process' });

    await processTextbox.click();
    await processTextbox.fill(value);
    logger.pass(`Filled "${value}" in the Process textbox`);

    // Wait after filling
    await page.waitForTimeout(2000);
  } catch (error) {
    logger.error(`Failed to fill Process textbox with "${value}": ${error}`);
    throw error;
  }
}
export async function verifyNoRecordsFound(page, expectedMessage: string = 'NO RECORDS FOUND') {
  logger.info(`Verifying message: "${expectedMessage}" in the table`);

  try {
    const noRecordsCell = page.locator(`//td[contains(text(),'${expectedMessage}')]`);
    await expect(noRecordsCell).toBeVisible();
    logger.pass(`Verified message "${expectedMessage}" is displayed in the table`);
  } catch (error) {
    logger.error(`Failed to verify message "${expectedMessage}": ${error}`);
    throw error;
  }
}
export async function editRowAndFillFollowUp(page, followUpDays: string) {
  try {
    const editButton = page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]");

    if (await editButton.isVisible()) {
      logger.pass('Edit button in row is visible');
    } else {
      logger.warn('Edit button in row is not visible');
      return; // exit if button not visible
    }

    // Click edit button
    await editButton.click();
    logger.info('Clicked Edit button');
    await page.waitForTimeout(2000);

    // Fill Follow Up field
    const followUpTextbox = page.getByPlaceholder('Follow Up (In Days)');
    await followUpTextbox.fill(followUpDays);
    logger.pass(`Entered "${followUpDays}" in Follow Up (In Days)`);

    await page.waitForTimeout(5000);
  } catch (error) {
    logger.error(`Failed to edit row and fill Follow Up: ${error}`);
    throw error;
  }
}



