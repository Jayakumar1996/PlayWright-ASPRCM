import { Page, expect } from '@playwright/test';
import logger from 'utils/logger';

export async function clickIfVisible(page: Page, locator: any, successMsg: string, failureMsg?: string) {
  if (await locator.isVisible()) {
    await locator.click();
    logger.pass(successMsg);
    return true;
  } else {
    logger.warn(failureMsg || `Element not found: ${locator}`);
    return false;
  }
}

export async function fillInput(page: Page, locator: any, value: string) {
  await locator.fill(value);
  logger.pass(`Filled input with value: ${value}`);
}

export async function selectDropdown(page: Page, locator: any, option: string) {
  await locator.click();
  await page.getByRole('option', { name: option }).click();
  logger.pass(`Selected dropdown option: ${option}`);
}

export async function addPointOfContact(page: Page, contact: any) {
  await clickIfVisible(page, page.getByRole('button', { name: 'Add Row' }), 'Add Row clicked for contact');
  await fillInput(page, page.getByRole('textbox', { name: 'Enter Name' }), contact.name);
  await fillInput(page, page.getByRole('textbox', { name: 'Enter Email ID' }), contact.email);
  await fillInput(page, page.getByPlaceholder('Enter Mobile Phone'), contact.mobile);
  if (contact.checked) await page.getByRole('checkbox').check();
  await clickIfVisible(page, page.getByRole('button', { name: 'Save' }), 'Point of Contact saved');
}


export async function editPointOfContact(
  page: Page,
  oldContactName: string,
  newContact: { name: string; email: string; mobile: string; checked: boolean }
) {
  // Ensure heading is visible
        await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
  await expect(page.getByRole('heading', { name: 'Point of Contact' })).toBeVisible();

  // Open contact row for editing
  const row = page.getByRole('row', { name: oldContactName });
  if (await row.isVisible()) {
    await row.getByRole('button').first().click();
    logger.pass(`Editing contact: ${oldContactName}`);
  } else {
    logger.error(`Contact row not found for: ${oldContactName}`);
    return;
  }

  // Update Name
  const nameInput = page.getByRole('textbox', { name: 'Enter Name' });
  await nameInput.click();
  await nameInput.press('ControlOrMeta+a');
  await nameInput.fill(newContact.name);

  // Update Email
  const emailInput = page.getByRole('textbox', { name: 'Enter Email ID' });
  await emailInput.click();
  await emailInput.press('ControlOrMeta+a');
  await emailInput.fill(newContact.email);

  // Update Mobile
  const mobileInput = page.getByRole('textbox', { name: 'Enter Mobile Phone' });
  await mobileInput.click();
  await mobileInput.press('ControlOrMeta+a');
  await mobileInput.fill(newContact.mobile);

  // Update checkbox
  const checkbox = page.getByRole('checkbox');
  if (newContact.checked) {
    await checkbox.check();
  } else {
    await checkbox.uncheck();
  }

  // Save
  await page.getByRole('button', { name: 'Save' }).click();

  // Validation
  await expect(page.getByRole('cell', { name: newContact.name })).toBeVisible();
  await expect(page.getByRole('cell', { name: newContact.email })).toBeVisible();
  await expect(page.getByRole('cell', { name: newContact.mobile })).toBeVisible();
  await expect(page.getByRole('cell', { name: newContact.checked ? 'Yes' : 'No' })).toBeVisible();

  logger.pass(`Contact updated successfully: ${newContact.name}`);
}
