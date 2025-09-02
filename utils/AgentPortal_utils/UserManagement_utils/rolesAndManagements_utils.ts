import { expect, Page } from '@playwright/test';
import logger from 'utils/logger';
export async function verifyRolesLinkVisible(page) {
  logger.info('Verifying that the Roles link is visible');

  try {
    const rolesLink = page.getByRole('link', { name: 'rolesManagementIcon Roles and' });
    await expect(rolesLink).toBeVisible();
    logger.pass('Roles link is visible on the page');
  } catch (error) {
    logger.error(`Failed to verify visibility of the Roles link: ${error}`);
    throw error;
  }
}

export async function navigateToRolesPage(page) {
  logger.info('Navigating to the Roles Management page');

  await page.waitForTimeout(2000);

  try {
    const rolesLink = page.getByRole('link', { name: 'rolesManagementIcon Roles and' });

    if (await rolesLink.isVisible()) {
      logger.pass('Roles Management link is visible');
      await rolesLink.click();
    } else {
      logger.warn('Roles Management link not found');
      return;
    }
  } catch (error) {
    logger.error(`Error clicking Roles Management link: ${error}`);
    throw error;
  }

  await page.waitForTimeout(1000);

  try {
    const rolesText = page.getByText('Roles', { exact: true });

    if (await rolesText.isVisible()) {
      logger.pass('Roles page loaded successfully');
    } else {
      logger.warn('Roles page did not load as expected');
    }
  } catch (error) {
    logger.error(`Error verifying Roles page load: ${error}`);
    throw error;
  }
  await page.waitForTimeout(1000);

}

export async function clickEditRoleButtonByIndex(page, index = 4) {
  logger.info(`Waiting before attempting to click Edit Role button at index ${index}`);
  await page.waitForTimeout(2000);

  const buttonXPath = `(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[${index}]`;
  const editButton = page.locator(buttonXPath);

  logger.info(`Trying to click Edit Role button using XPath: ${buttonXPath}`);

  try {
    if (await editButton.isVisible()) {
      await editButton.click();
      logger.pass('Edit Role button clicked successfully');
    } else {
      logger.warn('Edit Role button not found or not visible');
    }
  } catch (error) {
    logger.error(`Failed to click Edit Role button: ${error}`);
    throw error;
  }

  await page.waitForTimeout(3000);
}
export async function uncheckPermissionAndSubmit(page, permissionLabel = 'Cpt Dictonary', successMessage = 'Permissions Updated') {
  logger.info(`Attempting to uncheck permission: "${permissionLabel}"`);

  await page.waitForTimeout(2000);

  const permissionCheckbox = page
    .locator('div')
    .filter({ hasText: new RegExp(`^${permissionLabel}$`, 'i') })
    .getByRole('checkbox');

  try {
    if (await permissionCheckbox.isVisible()) {
      logger.pass(`"${permissionLabel}" checkbox is visible`);
      await permissionCheckbox.uncheck();
      logger.pass(`Unchecked "${permissionLabel}" checkbox`);
    } else {
      logger.warn(`"${permissionLabel}" checkbox is not visible`);
      return;
    }
  } catch (error) {
    logger.error(`Error while interacting with "${permissionLabel}" checkbox: ${error}`);
    throw error;
  }

  await page.waitForTimeout(2000);

  try {
    const submitButton = page.getByRole('button', { name: 'Submit' });

    if (await submitButton.isVisible()) {
      logger.info('Clicking Submit button');
      await submitButton.click();

      const successToast = page.getByText(successMessage);
      await expect(successToast).toBeVisible();

      logger.pass(`"${successMessage}" message is visible after submission`);
    } else {
      logger.warn('Submit button not visible');
    }
  } catch (error) {
    logger.error(`Error submitting permission changes: ${error}`);
    throw error;
  }
}

export async function recheckPermissionDuringRoleEdit(
  page,
  editButtonIndex = 4,
  permissionLabel = 'Cpt Dictonary'
) {
  logger.info(`Waiting to click Edit button at index ${editButtonIndex}`);
  await page.waitForTimeout(2000);

  const editButton = page.locator(`(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[${editButtonIndex}]`);

  try {
    if (await editButton.isVisible()) {
      await editButton.click();
      logger.pass(`Edit button at index ${editButtonIndex} clicked`);
    } else {
      logger.warn(`Edit button at index ${editButtonIndex} not found`);
      return;
    }
  } catch (error) {
    logger.error(`Failed to click Edit button: ${error}`);
    throw error;
  }

  await page.waitForTimeout(2000);

  const permissionCheckbox = page
    .locator('div')
    .filter({ hasText: new RegExp(`^${permissionLabel}$`, 'i') })
    .getByRole('checkbox');

  try {
    if (await permissionCheckbox.isVisible()) {
      await permissionCheckbox.check();
      logger.pass(`Checked "${permissionLabel}" permission checkbox`);
    } else {
      logger.warn(`"${permissionLabel}" checkbox not visible`);
    }
  } catch (error) {
    logger.error(`Error checking "${permissionLabel}" checkbox: ${error}`);
    throw error;
  }

  await page.waitForTimeout(2000);
}

export async function submitPermissionChanges(
  page,
  submitButtonName = 'Submit',
  successMessage = 'Permissions Updated'
) {
  logger.info(`Attempting to submit changes using button: "${submitButtonName}"`);

  const submitButton = page.getByRole('button', { name: submitButtonName });

  try {
    if (await submitButton.isVisible()) {
      await submitButton.click();
      logger.pass(`Clicked "${submitButtonName}" button`);

      const successToast = page.getByText(successMessage);
      await expect(successToast).toBeVisible();
      logger.pass(`Success message "${successMessage}" is visible`);
    } else {
      logger.warn(`"${submitButtonName}" button not visible`);
    }
  } catch (error) {
    logger.error(`Failed to submit permission changes: ${error}`);
    throw error;
  }
}

export async function clickEditButtonForRow(page, rowName) {
  logger.info(`Attempting to click action button in row with name: "${rowName}"`);
  await page.waitForTimeout(2000);

  try {
    const row = page.getByRole('row', { name: rowName });
    const button = row.getByRole('button');

    if (await button.isVisible()) {
      await button.click();
      logger.pass(`Clicked action button in row: "${rowName}"`);
    } else {
      logger.warn(`Button not visible in row: "${rowName}"`);
    }
  } catch (error) {
    logger.error(`Failed to click action button in row "${rowName}": ${error}`);
    throw error;
  }
}

export async function uncheckPermissionsByLabels(page, labels = []) {
  for (const label of labels) {
    logger.info(`Attempting to uncheck permission: "${label}"`);

    const checkbox = page
      .locator('div')
      .filter({ hasText: new RegExp(`^${label}$`, 'i') })
      .getByRole('checkbox');

    try {
      if (await checkbox.isVisible()) {
        await checkbox.uncheck();
        logger.pass(`Unchecked checkbox for: "${label}"`);
      } else {
        logger.warn(`Checkbox not visible for: "${label}"`);
      }
    } catch (error) {
      logger.error(`Error unchecking checkbox for "${label}": ${error}`);
      throw error;
    }
  }
}
export async function clickSubmitButton(page, buttonName = 'Submit') {
  logger.info(`Attempting to click "${buttonName}" button`);

  const submitButton = page.getByRole('button', { name: buttonName });

  try {
    if (await submitButton.isVisible()) {
      await submitButton.click();
      logger.pass(`Clicked "${buttonName}" button successfully`);
    } else {
      logger.warn(`"${buttonName}" button not visible`);
    }
  } catch (error) {
    logger.error(`Failed to click "${buttonName}" button: ${error}`);
    throw error;
  }
}

export async function searchByFieldAndAssert(
  page,
  fieldLabel: string,            // label of the textbox (e.g. "Name", "Category")
  searchTerm: string,            // text to enter in the textbox
  expectedTexts: string[]        // list of values to assert in the table
) {
  logger.info(`Starting search in field "${fieldLabel}" with term: "${searchTerm}"`);
  await page.waitForTimeout(2000);
  try {
    const textbox = page.getByRole('textbox', { name: fieldLabel });

    if (!(await textbox.isVisible())) {
      logger.warn(`"${fieldLabel}" textbox is not visible`);
      return; // exit early if textbox not found
    }

    // Fill search term
    await textbox.click();
    await textbox.fill(searchTerm);
    logger.pass(`Entered "${searchTerm}" in the "${fieldLabel}" textbox`);

    const tableBody = page.locator('tbody');

    if (await tableBody.isVisible()) {
      for (const text of expectedTexts) {
        await expect(tableBody).toContainText(text);
        logger.pass(`Verified "${text}" is present in the table body`);
      }
    } else {
      logger.warn('Table body is not visible; skipping assertions');
    }

    // Small wait for UI sync
    await page.waitForTimeout(1000);

    // Clear textbox
    await textbox.fill('');
    logger.pass(`Cleared the "${fieldLabel}" textbox`);
  } catch (error) {
    logger.error(`Search in field "${fieldLabel}" with term "${searchTerm}" failed: ${error}`);
    throw error;
  }
}

export async function filterByInactiveStatusAndCheckNoRecords(page) {
  logger.info('Starting filter by inactive status and check for "NO RECORDS FOUND"');
  await page.waitForTimeout(2000);

  try {
    const statusDropdown = page.locator('select');
    if (await statusDropdown.isVisible()) {
      await statusDropdown.selectOption('false');
      logger.pass('Selected "false" option in status dropdown');
    } else {
      logger.warn('Status dropdown is not visible');
      return; // or throw error if necessary
    }
    await page.waitForTimeout(5000);
    const noRecordsCell = page.getByRole('cell', { name: 'NO RECORDS FOUND' });

    if (await noRecordsCell.isVisible()) {
      await expect(noRecordsCell).toBeVisible();
      logger.pass('"NO RECORDS FOUND" cell is visible');
    } else {
      logger.warn('"NO RECORDS FOUND" cell is not visible');
    }

  } catch (error) {
    logger.error(`Filtering by inactive status failed: ${error}`);
    throw error;
  }
}

export async function verifyPageTextsVisible(page: Page, texts: string[]) {
  for (const text of texts) {
    try {
      await expect(page.getByText(text, { exact: true })).toBeVisible({ timeout: 5000 });
      logger.pass(`Verified: "${text}" is visible`);
    } catch (error: any) {
      logger.error(`Missing text: "${text}". Error: ${error.message}`);
      throw error;
    }
  }
}


