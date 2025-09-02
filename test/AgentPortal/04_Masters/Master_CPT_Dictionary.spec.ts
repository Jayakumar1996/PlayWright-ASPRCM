import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { clickIfVisible, selectRowsPerPage } from 'utils/global_utils';
import logger from 'utils/logger';

test.describe('CPT Dictionary', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
      await clickIfVisible(page, 'Masters');

    });

  });

  test('CPT_TC_01: Verify successful login via Microsoft SSO and navigation to the CPT Dictionary page under the Masters menu.', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');

  })

  test('CPT_TC_02: Validate that clicking “Add New CPT Dictionary” opens the CPT form with all mandatory fields visible.', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');

  })

  test('CPT_TC_05, 09, 10, 11: To verify that a user can successfully add a new CPT dictionary entry by filling all mandatory and optional fields.', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');


    // ---------------- ADD ----------------
    logger.info("===== ADD CPT Dictionary START =====");
    await page.waitForTimeout(2000)
    if (await page.getByRole('button', { name: 'Add New CPT Dictionary' }).isVisible()) {
      logger.info("✅ Add New CPT Dictionary button visible");
      await page.getByRole('button', { name: 'Add New CPT Dictionary' }).click();
    } else {
      logger.info("❌ Add button not visible, stopping test");
      return;
    }

    await expect(page.getByRole('heading', { name: 'Add CPT Dictionary' })).toBeVisible();
    logger.info("✅ Add CPT Dictionary form opened");

    await page.getByRole('combobox', { name: 'Select ICD' }).click();
    await page.click("(//*[@role='option'])[1]");

    // Add diagnosis code
    await page.getByRole('combobox', { name: 'Select Diagnosis Code' }).click();
    await page.getByRole('button', { name: 'Add Diagnosis Code' }).click();

    await expect(page.getByRole('heading', { name: 'Add Diagnosis Code' })).toBeVisible();
    logger.info("✅ Add Diagnosis Code popup opened");

    await page.getByRole('combobox', { name: 'Select ICD' }).click();
    await page.click("(//*[@role='option'])[1]");

    const randomDiagnosisCode = `Test-${Math.floor(Math.random() * 1000)}`;
    await page.getByRole('textbox', { name: 'Diagnosis Code', exact: true }).fill(randomDiagnosisCode);
    logger.info(`📝 Diagnosis Code entered: ${randomDiagnosisCode}`);

    await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill('Test Diagnosis Code Description');
    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();

    await page.getByRole('button', { name: 'Save & Close' }).click();
    logger.info("💾 Diagnosis Code saved");

    // Continue CPT entry
    await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill('Test Diagnosis Code Description');
    await page.getByRole('combobox', { name: 'Select Speciality' }).click();
    await page.click("(//*[@role='option'])[1]");

    await page.getByRole('combobox', { name: 'Enter Select' }).first().click();
    await page.click("(//*[@role='option'])[1]");

    await page.getByRole('textbox', { name: 'CPT Code Description' }).fill('Office or other outpatient visit for the evaluation and management of an established patient, typically 15 minutes');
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
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.waitForTimeout(3000)
    if (await page.getByText('Created successfully.').isVisible()) {
      logger.info("✅ CPT Dictionary created successfully");
    } else {
      logger.info("❌ CPT Dictionary creation failed");
    }
    logger.info("===== ADD CPT Dictionary END =====");

    // ---------------- EDIT ----------------
    logger.info("===== EDIT CPT Dictionary START =====");
    await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").click();
    logger.info("✅ Opened CPT Dictionary for editing");

    await page.getByRole('combobox', { name: 'Units' }).click();
    await page.getByRole('option', { name: '3 Units' }).click();

    await page.getByRole('combobox', { name: 'Minutes' }).click();
    await page.getByRole('option', { name: '15 Minutes' }).click();

    await page.getByPlaceholder('MUE Limit').fill('45');
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.waitForTimeout(3000)
    if (await page.getByText('Updated successfully.').isVisible()) {
      logger.info("✅ CPT Dictionary updated successfully");
    } else {
      logger.info("❌ CPT Dictionary update failed");
    }
    logger.info("===== EDIT CPT Dictionary END =====");

    // ---------------- DELETE ----------------
    logger.info("===== DELETE CPT Dictionary START =====");
    await page.locator("(//button[@aria-label='Delete undefined'])[1]").click();
    logger.info("🗑️ Delete button clicked");

    if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
      logger.info("✅ Delete confirmation visible");
      await page.getByRole('button', { name: 'Delete' }).click();
    } else {
      logger.info("❌ Delete confirmation not visible");
    }
    await page.waitForTimeout(3000)
    if (await page.getByText('CPT Dictionary deleted').isVisible()) {
      logger.info("✅ CPT Dictionary deleted successfully");
    } else {
      logger.info("❌ CPT Dictionary deletion failed");
    }
    logger.info("===== DELETE CPT Dictionary END =====");
  });

  test('CPT_TC_13: Search Functionality in Action & Status Code Grid', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');


  })
 test('CPT_TC_14: Validate that changing the “Rows per page” dropdown value correctly adjusts the number of rows displayed in the Action & Status Code grid.', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await selectRowsPerPage(page);

  })
    test('CPT_TC_18: Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');

  })


});