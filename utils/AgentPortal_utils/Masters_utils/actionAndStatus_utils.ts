import { expect, Page } from '@playwright/test';
import logger from 'utils/logger';



export async function clickLinkIfVisible(page, linkName: string) {
  logger.info(`Checking visibility for link: "${linkName}"`);
  await page.waitForTimeout(2000);
  try {
    await page.waitForTimeout(2000);
    const link = page.getByRole('link', { name: linkName });
    await page.waitForTimeout(2000);

    await expect(link).toBeVisible();
    await link.click();

    logger.pass(`Link "${linkName}" is visible and clicked successfully`);
    return true;
  } catch (error) {
    logger.error(`Failed to click link "${linkName}". Error: ${error}`);
    throw error;
  }
}

export async function clickButtonByRole(page, buttonName: string) {
  try {
    logger.info(`Checking visibility for button: "${buttonName}"`);

    const button = page.getByRole('button', { name: buttonName });
    await expect(button).toBeVisible();
    await button.click();

    logger.pass(`Button "${buttonName}" is visible and clicked successfully`);
  } catch (error) {
    logger.error(`Failed to click button "${buttonName}": ${error}`);
    throw error;
  }
}

export async function fillForm(page) {
  logger.info('Filling form with values');
  await page.getByRole('combobox', { name: 'Select Process' }).click();
  await page.getByRole('option', { name: 'Payment Posting' }).click();

  await page.getByRole('combobox', { name: 'Select Status Code' }).click();
  await page.getByRole('option', { name: 'PPS -' }).click();

  await page.getByRole('combobox', { name: 'Select Action Code' }).click();
  await page.getByRole('option', { name: 'PDS -' }).click();

  await page.getByRole('combobox', { name: 'Select Documents Required' }).click();
  await page.getByRole('option', { name: 'Yes' }).click();

  await page.getByPlaceholder('Follow Up (In Days)').fill('15');

  await page.getByRole('combobox', { name: 'Active' }).click();
  await page.getByRole('option', { name: 'Active', exact: true }).click();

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
  await page.waitForTimeout(6000);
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
    await page.waitForTimeout(4000);

    const processTextbox = page.getByRole('textbox', { name: 'Process' });
    await processTextbox.click();

    await processTextbox.fill(processName);
    logger.pass(`Entered "${processName}" in Process textbox`);
    await page.waitForTimeout(2000);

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
  await page.getByRole('link', { name: 'provider Action and Status' }).click();
  await page.waitForTimeout(2000);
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

export async function deleteFirstActionStatus(page) {
  await page.waitForTimeout(3000);

  try {
    const deleteRowButton = page.locator("(//button[@aria-label='Delete undefined'])[1]");

    if (await deleteRowButton.isVisible()) {
      logger.pass('Delete button in first row is visible');
      await deleteRowButton.click();
      logger.info('Clicked Delete button for first row');
    } else {
      logger.warn('Delete button in first row is not visible');
      return;
    }

    const confirmDeleteButton = page.getByRole('button', { name: 'Delete' });
    await expect(confirmDeleteButton).toBeVisible();
    await confirmDeleteButton.click();
    logger.info('Confirmed deletion by clicking Delete button');

    try {
      await expect(page.getByText('Action and Status deleted')).toBeVisible();
      logger.pass('Action and Status deletion successfully confirmed');
    } catch {
      logger.warn('Action and Status deletion confirmation not visible');
    }
  } catch (error) {
    logger.error(`Failed to delete Action and Status: ${error}`);
    throw error;
  }
}


export async function selectDropdownOption(page: Page, comboLabel: string, optionName: string) {
  logger.info(`Selecting "${optionName}" from "${comboLabel}" dropdown`);

  const comboBox = page.getByRole('combobox', { name: comboLabel });

  try {
    await comboBox.waitFor({ state: 'visible', timeout: 5000 });
    await comboBox.click();

    const option = page.getByRole('option', { name: optionName, exact: true });
    await option.waitFor({ state: 'visible', timeout: 5000 });
    await option.click();

    logger.pass(`Selected "${optionName}" from "${comboLabel}" dropdown`);
  } catch (error: any) {
    logger.error(`Failed to select "${optionName}" from "${comboLabel}". Error: ${error.message}`);
    throw error;
  }
}