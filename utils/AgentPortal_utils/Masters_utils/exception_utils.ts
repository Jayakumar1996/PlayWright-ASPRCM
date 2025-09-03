import { expect, Page } from '@playwright/test';
import logger from 'utils/logger';


export async function fillExceptionForm(
  page: Page,
  processName?: string,
  exceptionText?: string,
  documentRequired?: string,
  followUpDays?: string
) {
  try {
    // Select process if provided
    if (processName) {
      logger.info(`Selecting process: "${processName}"`);
      const processDropdown = page.getByRole('combobox', { name: 'select Select' });
      await processDropdown.waitFor({ state: 'visible', timeout: 5000 });
      await processDropdown.click();
      const processOption = page.getByRole('option', { name: processName });
      await processOption.waitFor({ state: 'visible', timeout: 5000 });
      await processOption.click();
      logger.pass(`Process "${processName}" selected successfully`);
    } else {
      logger.info('Skipping process selection');
    }

    // Fill Exception textbox if provided
    if (exceptionText) {
      logger.info(`Entering exception text: "${exceptionText}"`);
      const exceptionTextbox = page.getByRole('textbox', { name: 'Exception' });
      await exceptionTextbox.waitFor({ state: 'visible', timeout: 5000 });
      await exceptionTextbox.fill(exceptionText);
      logger.pass('Exception textbox filled');
    } else {
      logger.info('Skipping Exception textbox');
    }

    // Select Document Required if provided
    if (documentRequired) {
      logger.info(`Selecting Document Required: "${documentRequired}"`);
      const docDropdown = page.getByRole('combobox', { name: 'Select Document Required' });
      await docDropdown.waitFor({ state: 'visible', timeout: 5000 });
      await docDropdown.click();
      const docOption = page.getByRole('option', { name: documentRequired });
      await docOption.waitFor({ state: 'visible', timeout: 5000 });
      await docOption.click();
      logger.pass(`Document Required "${documentRequired}" selected`);
    } else {
      logger.info('Skipping Document Required selection');
    }

    // Fill Follow Up days if provided
    if (followUpDays) {
      logger.info(`Entering Follow Up days: "${followUpDays}"`);
      const followUpTextbox = page.getByPlaceholder('Follow Up (In Days)');
      await followUpTextbox.waitFor({ state: 'visible', timeout: 5000 });
      await followUpTextbox.fill(followUpDays);
      logger.pass(`Follow Up days set to "${followUpDays}"`);
    } else {
      logger.info('Skipping Follow Up days');
    }

    // Short wait for UI update
    await page.waitForTimeout(4000);

  } catch (error: any) {
    logger.error(`Failed to fill exception form. Error: ${error.message}`);
    throw error;
  }
}

export async function editExceptionButton(page: Page) {
  logger.info('Trying to edit Exception...');

  try {
    const editButton = page.locator("(//*[name()='svg' and @class='lucide lucide-square-pen w-4 h-4'])[1]");
    await editButton.waitFor({ state: 'visible', timeout: 5000 });
    await editButton.click();
    logger.pass('Edit button clicked successfully');
    
    await page.waitForTimeout(2000); // short wait for UI update
  } catch (error: any) {
    logger.error(`Failed to click edit button. Error: ${error.message}`);
    throw error;
  }
}

export async function verifyExceptionPageHeaders(page: Page) {
  logger.info('Verifying Exception page headers...');

  try {
    await expect(page.getByText('Exception Add New Exception')).toBeVisible();
    await expect(page.getByText('Process↑')).toBeVisible();
    await expect(page.getByText('Exception↑')).toBeVisible();
    await expect(page.getByText('Document Required↑')).toBeVisible();
    await expect(page.getByText('Follow Up In Days↑')).toBeVisible();
    await expect(page.getByText('Status↑')).toBeVisible();
    await expect(page.getByText('Action', { exact: true })).toBeVisible();

    logger.pass('All Exception page headers verified successfully');
  } catch (error: any) {
    logger.error(`Exception page headers verification failed. Error: ${error.message}`);
    throw error;
  }
}