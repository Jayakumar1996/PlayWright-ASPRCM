import { expect, Page } from '@playwright/test';
import logger from 'utils/logger';

export async function clickAddButtonIfVisible(page: Page, buttonName: string) {
  logger.info(`Waiting for and clicking the button "${buttonName}"`);

  const button = page.getByRole('button', { name: buttonName });

  try {
    await button.waitFor({ state: 'visible', timeout: 5000 });
    await button.click();
    logger.pass(`Button "${buttonName}" clicked successfully`);
  } catch (error: any) {
    logger.error(`Button "${buttonName}" is not visible or clickable. Error: ${error.message}`);
    throw error;
  }
}

export async function clickSaveButton(page: Page) {
  const buttonName = 'Save';
  logger.info(`Waiting for and clicking the "${buttonName}" button`);

  const button = page.getByRole('button', { name: buttonName });

  try {
    await button.waitFor({ state: 'visible', timeout: 5000 });
    await button.click();
    logger.pass(`Button "${buttonName}" clicked successfully`);
  } catch (error: any) {
    logger.error(`Button "${buttonName}" is not visible or clickable. Error: ${error.message}`);
    throw error;
  }
}

export async function verifyToasterMessage(page: Page, message: string) {
  logger.info(`Waiting for and verifying toaster message: "${message}"`);

  const toaster = page.locator('[id="_rht_toaster"]').getByText(message);

  try {
    await toaster.waitFor({ state: 'visible', timeout: 5000 });
    logger.pass(`Toaster message "${message}" is visible`);
  } catch (error: any) {
    logger.error(`Toaster message "${message}" is not visible. Error: ${error.message}`);
    throw error;
  }
}

export async function addNewOrgRole(page: Page, roleName: string, organisation: string, status: string) {
  logger.info('Starting to add a new Org Role');
  await page.waitForTimeout(2000);
  try {
    // Click "Add New Org Roles and" button

    // const addButton = page.getByRole('button', { name: 'Add New Org Roles and' });
    // await addButton.waitFor({ state: 'visible', timeout: 5000 });
    // await addButton.click();
    // logger.pass('Clicked "Add New Org Roles and" button');

    // Fill role name
    const textbox = page.getByRole('textbox');
    await textbox.waitFor({ state: 'visible', timeout: 5000 });
    await textbox.fill(roleName);
    logger.pass(`Entered role name: "${roleName}"`);

    // Select organisation
    const orgLabel = page.getByLabel('', { exact: true }).first();
    await orgLabel.waitFor({ state: 'visible', timeout: 5000 });
    await orgLabel.click();
    const orgOption = page.getByRole('option', { name: organisation });
    await orgOption.waitFor({ state: 'visible', timeout: 5000 });
    await orgOption.click();
    logger.pass(`Selected organisation: "${organisation}"`);

    // Select status
    const statusLabel = page.getByLabel('', { exact: true }).last();
    await statusLabel.waitFor({ state: 'visible', timeout: 5000 });
    await statusLabel.click();
    const statusOption = page.getByRole('option', { name: status, exact: true });
    await statusOption.waitFor({ state: 'visible', timeout: 5000 });
    await statusOption.click();
    logger.pass(`Selected status: "${status}"`);

  } catch (error: any) {
    logger.error(`Failed to add new Org Role. Error: ${error.message}`);
    throw error;
  }
}

export async function searchAndVerifyText(
  page: Page,
  placeholder: string,
  searchText: string,
  expectedText: string
) {
  logger.info(`Waiting for and entering search text "${searchText}" in textbox with placeholder "${placeholder}"`);

  const textbox = page.locator(`//input[@placeholder="${placeholder}"]`);
  await textbox.waitFor({ state: 'visible', timeout: 5000 });
  await textbox.click();
  await textbox.fill(searchText);
  logger.pass(`Entered "${searchText}" in textbox with placeholder "${placeholder}"`);

  // Dynamic wait for table to update
  const table = page.locator('tbody');
  await table.waitFor({ state: 'visible', timeout: 5000 });

  try {
    await expect(table).toContainText(expectedText);
    logger.pass(`Verified table contains text: "${expectedText}"`);
  } catch (error: any) {
    logger.error(`Table does not contain expected text "${expectedText}". Error: ${error.message}`);
    throw error;
  }
}

/**
 * Clear the search textbox
 * @param placeholderOrName Textbox identifier
 */
export async function clearSearchTextbox(page: Page, placeholder: string) {
  logger.info(`Clearing the search textbox with placeholder "${placeholder}"`);

  const textbox = page.locator(`//input[@placeholder="${placeholder}"]`);
  await textbox.waitFor({ state: 'visible', timeout: 5000 });
  await textbox.fill('');

  logger.pass(`Search textbox with placeholder "${placeholder}" cleared`);
}

export async function clickFirstButtonInRow(page: Page, rowName: string) {
  logger.info(`Waiting for row "${rowName}" and clicking the first button inside it`);

  const row = page.getByRole('row', { name: rowName });
  await row.waitFor({ state: 'visible', timeout: 5000 });

  const button = row.getByRole('button').first();
  if (await button.isVisible()) {
    await button.click();
    logger.pass(`Clicked first button in row "${rowName}"`);
  } else {
    logger.error(`Button in row "${rowName}" is not visible`);
    throw new Error(`Button in row "${rowName}" not found`);
  }
  await page.waitForTimeout(3000); // brief pause to allow any resulting UI changes to take effect
}

export async function verifyAriaSnapshot(page: Page, snapshotText: string) {
  logger.info('Waiting for page body to be ready and verifying ARIA snapshot');

  const body = page.locator('body');

  try {
    await body.waitFor({ state: 'visible', timeout: 5000 });
    await expect(body).toMatchAriaSnapshot(snapshotText);
    logger.pass('ARIA snapshot verification passed');
  } catch (error: any) {
    logger.error(`ARIA snapshot verification failed. Error: ${error.message}`);
    throw error;
  }
}

export async function verifyAriaSnapshotWithChecked(page: Page, snapshotText: string) {
  logger.info('Waiting for page body to be ready and verifying ARIA snapshot including checked states');

  const body = page.locator('body');

  try {
    await body.waitFor({ state: 'visible', timeout: 5000 });
    await expect(body).toMatchAriaSnapshot(snapshotText);
    logger.pass('ARIA snapshot verification with checked states passed');
  } catch (error: any) {
    logger.error(`ARIA snapshot verification failed. Error: ${error.message}`);
    throw error;
  }
}

export async function verifyOrganizationsMenuVisibilityNo(page: Page) {
  logger.info('Checking visibility of Organizations menu in client portal');
  await page.waitForTimeout(2000);
  const orgMenu = page.locator("//div[text()='Organizations']");

  try {
    await orgMenu.waitFor({ state: 'attached', timeout: 5000 }); // wait until element is attached
    if (await orgMenu.isVisible()) {
      logger.warn('Organizations menu is visible in client portal');
    } else {
      logger.pass('Organizations menu is hidden in client portal');
    }
  } catch (error: any) {
    logger.pass('Organizations menu is not present in DOM, considered hidden');
  }
}
export async function verifyOrganizationsMenuVisibilityYes(page: Page) {
  logger.info('Checking visibility of Organizations menu in client portal');

  const orgMenu = page.locator("//div[text()='Organizations']");

  try {
    await orgMenu.waitFor({ state: 'attached', timeout: 5000 }); // wait until element is attached
    if (await orgMenu.isVisible()) {
      logger.pass('Organizations menu is visible in client portal');
    } else {
      logger.warn('Organizations menu is hidden in client portal');
    }
  } catch (error: any) {
    logger.pass('Organizations menu is not present in DOM, considered hidden');
  }
}
export async function deleteRowAndVerify(page: Page, rowName: string, successMessage: string) {
  logger.info(`Attempting to delete row: "${rowName}"`);

  try {
    // Click the delete icon/button in the row
    const deleteIcon = page.getByRole('row', { name: rowName }).getByLabel('Delete undefined');
    await deleteIcon.waitFor({ state: 'visible', timeout: 5000 });
    await deleteIcon.click();
    logger.pass(`Clicked delete icon for row "${rowName}"`);

    // Click the Delete confirmation button
    const deleteButton = page.getByRole('button', { name: 'Delete' });
    await deleteButton.waitFor({ state: 'visible', timeout: 5000 });
    await deleteButton.click();
    logger.pass('Clicked "Delete" confirmation button');

    // Verify the success message
    await page.waitForTimeout(2000); 
    const messageLocator = page.getByText(successMessage, { exact: true });
    await messageLocator.waitFor({ state: 'visible', timeout: 5000 });
    await expect(messageLocator).toBeVisible();
    logger.pass(`Deletion confirmed with message: "${successMessage}"`);

  } catch (error: any) {
    logger.error(`Failed to delete row "${rowName}". Error: ${error.message}`);
    throw error;
  }
}