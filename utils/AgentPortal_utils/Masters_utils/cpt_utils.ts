import { expect, Page, Locator } from '@playwright/test';
import logger from 'utils/logger';

// Reusable function: Add Diagnosis Code
export async function addDiagnosisCode(page) {
    logger.info("===== ADD Diagnosis Code START =====");

    await page.getByRole('combobox', { name: 'Select ICD' }).click();
    await page.click("(//*[@role='option'])[1]");

    // Add diagnosis code
    await page.getByRole('combobox', { name: 'Select Diagnosis Code' }).click();
    await page.getByRole('button', { name: 'Add Diagnosis Code' }).click();
    await page.waitForTimeout(2000); // ⏳ keep wait here
    try {
        await expect(page.getByRole('heading', { name: 'Add Diagnosis Code' })).toBeVisible();
        logger.pass("Add Diagnosis Code popup opened");
    } catch {
        logger.error("Add Diagnosis Code popup not opened");
    }

    await page.getByRole('combobox', { name: 'Select ICD' }).click();
    await page.click("(//*[@role='option'])[1]");

    const randomDiagnosisCode = `Test-${Math.floor(Math.random() * 1000)}`;
    await page.getByRole('textbox', { name: 'Diagnosis Code', exact: true }).fill(randomDiagnosisCode);
    logger.info(`Diagnosis Code entered: ${randomDiagnosisCode}`);

    await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill('Test Diagnosis Code Description');
    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();

    await page.getByRole('button', { name: 'Save & Close' }).click();
    logger.info("Diagnosis Code save action triggered");

    await page.waitForTimeout(2000); // ⏳ keep wait here
    await page.getByRole('button', { name: 'Save & Close' }).click();
    try {
        await expect(page.getByText('Success')).toBeVisible();
        logger.pass("Diagnosis Code saved successfully");
    } catch {
        logger.error("Diagnosis Code save failed");
    }

    logger.info("===== ADD Diagnosis Code END =====");
}

// Reusable function: Add CPT Dictionary
export async function addCPTEntry(page) {
    logger.info("===== ADD CPT Dictionary START =====");

    await page.waitForTimeout(2000); // ⏳ keep wait here

    await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill('Test Diagnosis Code Description');
    await page.getByRole('combobox', { name: 'Select Speciality' }).click();
    await page.click("(//*[@role='option'])[1]");

    await page.getByRole('combobox', { name: 'Enter Select' }).first().click();
    await page.click("(//*[@role='option'])[1]");

    await page.waitForTimeout(2000); // ⏳ keep wait here

    await page.getByRole('textbox', { name: 'CPT Code Description' })
        .fill('Outpatient visit for the evaluation and management of an established patient, typically 15 minutes');
    await page.getByPlaceholder('MUE Limit').fill('25');

    await page.getByRole('combobox', { name: 'Select Billing Frequency' }).click();
    await page.getByRole('option', { name: 'Per Week' }).click();

    await page.getByRole('combobox', { name: 'Enter Select' }).click();
    await page.getByRole('option', { name: '2 Units' }).click();

    await page.getByRole('combobox', { name: 'Select Unit Type' }).click();
    await page.getByRole('option', { name: '30 Minutes' }).click();

    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();

    await page.getByRole('textbox', { name: 'Enter Text Area' }).fill('Testing');

    await page.waitForTimeout(2000); // ⏳ keep wait here

    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.waitForTimeout(3000); // ⏳ keep wait here

    try {
        await expect(page.getByText('Created successfully.')).toBeVisible();
        logger.pass("CPT Dictionary created successfully");
    } catch {
        logger.error("CPT Dictionary creation failed");
    }

    logger.info("===== ADD CPT Dictionary END =====");
}

export async function verifyDiagnosisDescription(page, descriptionText: string) {
  logger.info("===== VERIFY DIAGNOSIS CODE DESCRIPTION START =====");

  await page.waitForTimeout(2000);

  logger.info(`Filling Diagnosis Code Description with: "${descriptionText}"`);
  await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).click();
  await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill(descriptionText);

  await page.waitForTimeout(2000);

  try {
    await expect(page.locator('tbody')).toContainText(descriptionText);
    logger.pass(`Diagnosis Code Description "${descriptionText}" is visible in the table`);
  } catch {
    logger.error(`Diagnosis Code Description "${descriptionText}" was NOT found in the table`);
  }

  logger.info("===== VERIFY DIAGNOSIS CODE DESCRIPTION END =====");
}
export async function editCptDictionary(page, units: string, minutes: string, mueLimit: string) {
  await page.waitForTimeout(2000);

  // ---------------- EDIT ----------------
  logger.info("===== EDIT CPT Dictionary START =====");

  await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").click();
  logger.pass("Opened CPT Dictionary for editing");

  // Select Units
  await page.getByRole('combobox', { name: 'Units' }).click();
  await page.getByRole('option', { name: units }).click();
  logger.info(`Units set to: ${units}`);

  // Select Minutes
  await page.getByRole('combobox', { name: 'Minutes' }).click();
  await page.getByRole('option', { name: minutes }).click();
  logger.info(`Minutes set to: ${minutes}`);

  // Fill MUE Limit
  await page.getByPlaceholder('MUE Limit').fill(mueLimit);
  logger.info(`MUE Limit entered: ${mueLimit}`);

  // Save & Close
  await page.getByRole('button', { name: 'Save & Close' }).click();

  await page.waitForTimeout(3000);

  try {
    await expect(page.getByText('Updated successfully.')).toBeVisible();
    logger.pass("CPT Dictionary updated successfully");
  } catch {
    logger.error("CPT Dictionary update failed");
  }

  logger.info("===== EDIT CPT Dictionary END =====");
}

export async function deleteCPTDictionary(page: Page) {
  await page.waitForTimeout(2000);

  // ---------------- DELETE ----------------
  logger.info("===== DELETE CPT Dictionary START =====");
  await page.locator("(//button[@aria-label='Delete undefined'])[1]").click();
  logger.pass("Delete button clicked");

  try {
    await expect(page.locator('div').filter({ hasText: /^Delete$/ })).toBeVisible();
    logger.pass("Delete confirmation visible");
    await page.getByRole('button', { name: 'Delete' }).click();
  } catch {
    logger.error("Delete confirmation not visible");
  }

  await page.waitForTimeout(3000);

  try {
    await expect(page.getByText('CPT Dictionary deleted')).toBeVisible();
    logger.pass("CPT Dictionary deleted successfully");
  } catch {
    logger.error("CPT Dictionary deletion failed");
  }

  logger.info("===== DELETE CPT Dictionary END =====");
}

export async function addCPTEntryDblClick(page) {
    logger.info("===== ADD CPT Dictionary START =====");

    await page.waitForTimeout(2000); // ⏳ keep wait here

    await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill('Genetic diseases');
    await page.getByRole('combobox', { name: 'Select Speciality' }).click();
    await page.click("(//*[@role='option'])[1]");

    await page.getByRole('combobox', { name: 'Enter Select' }).first().click();
    await page.click("(//*[@role='option'])[1]");

    await page.waitForTimeout(2000); // ⏳ keep wait here

    await page.getByRole('textbox', { name: 'CPT Code Description' })
        .fill('Outpatient visit for the evaluation and management of an established patient, typically 15 minutes');
    await page.getByPlaceholder('MUE Limit').fill('25');

    await page.getByRole('combobox', { name: 'Select Billing Frequency' }).click();
    await page.getByRole('option', { name: 'Per Week' }).click();

    await page.getByRole('combobox', { name: 'Enter Select' }).click();
    await page.getByRole('option', { name: '2 Units' }).click();

    await page.getByRole('combobox', { name: 'Select Unit Type' }).click();
    await page.getByRole('option', { name: '30 Minutes' }).click();

    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();

    await page.getByRole('textbox', { name: 'Enter Text Area' }).fill('Testing');

    await page.waitForTimeout(2000); // ⏳ keep wait here

    await page.getByRole('button', { name: 'Save & Close' }).dblclick();
    await page.waitForTimeout(3000); // ⏳ keep wait here

    try {
        await expect(page.getByText('Created successfully.')).toBeVisible();
        logger.pass("CPT Dictionary created successfully");
    } catch {
        logger.error("CPT Dictionary creation failed");
    }

    logger.info("===== ADD CPT Dictionary END =====");
}

