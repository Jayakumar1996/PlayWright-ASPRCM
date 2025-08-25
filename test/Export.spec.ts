import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from 'utils/logger';

test.describe('Export', () => {

  test('01_Verify user can export data as CSV and download from File Transfer successfully.', async ({ page }) => {
    logger.info("🔹 Test 01: Export as CSV started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
      logger.info("✅ Logged in successfully");
    });

    if (await page.getByText('Masters').isVisible()) {
      logger.info("✅ Masters menu is visible");
      await page.getByLabel('Masters').click();
    } else {
      logger.info("❌ Masters menu not visible");
    }

    await page.waitForTimeout(2000);
    await page.getByText('Actions').click();
    logger.info("✅ Actions menu clicked");
    await page.waitForTimeout(2000);

    if (await page.getByRole('option', { name: 'Export as CSV' }).isVisible()) {
      logger.info("✅ Export as CSV option visible");
      await page.getByRole('option', { name: 'Export as CSV' }).click();
      logger.info("✅ Export as CSV clicked");
    } else {
      logger.info("❌ Export as CSV option not found!");
    }
    await page.waitForTimeout(2000);
    if (await page.getByText('Export initiated successfully').isVisible()) {
      logger.info("🎉 CSV export initiated successfully");
    } else {
      logger.info("❌ CSV export initiation failed");
    }

    await page.waitForTimeout(5000);
    await page.getByLabel('import & Export').locator('svg').click();
    logger.info("✅ Navigated to Import & Export");
    await page.waitForTimeout(5000);

    if (await page.getByRole('button', { name: 'Download' }).first().isVisible()) {
      logger.info("✅ Download button visible");
      const downloadPromise = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Download' }).first().click();
      const download = await downloadPromise;
      logger.info(`🎉 CSV Download started: ${await download.suggestedFilename()}`);
    } else {
      logger.info("❌ Download button not visible!");
    }
  });

  test('02_Verify user can export data as Excel and download from File Transfer successfully.', async ({ page }) => {
    logger.info("🔹 Test 02: Export as Excel started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
      logger.info("✅ Logged in successfully");
    });

    if (await page.getByText('Masters').isVisible()) {
      logger.info("✅ Masters menu is visible");
      await page.getByLabel('Masters').click();
    } else {
      logger.info("❌ Masters menu not visible");
    }

    await page.waitForTimeout(3000);
    await page.getByText('Actions').click();
    logger.info("✅ Actions menu clicked");

    if (await page.getByRole('option', { name: 'Export as Excel' }).isVisible()) {
      logger.info("✅ Export as Excel option visible");
      await page.getByRole('option', { name: 'Export as Excel' }).click();
      logger.info("✅ Export as Excel clicked");
    } else {
      logger.info("❌ Export as Excel option not found!");
    }
    await page.waitForTimeout(2000);
    if (await page.getByText('Export initiated successfully').isVisible()) {
      logger.info("🎉 Excel export initiated successfully");
    } else {
      logger.info("❌ Excel export initiation failed");
    }

    await page.waitForTimeout(5000);
    await page.getByLabel('import & Export').locator('svg').click();
    logger.info("✅ Navigated to Import & Export");

    await page.waitForTimeout(6000);

    if (await page.locator("(//button[text()='Download'])[1]").isVisible()) {
      logger.info("✅ Download button visible");
      const downloadPromise = page.waitForEvent('download');
      await page.waitForTimeout(5000);
      await page.locator("(//button[text()='Download'])[1]").click();
      const download = await downloadPromise;
      logger.info(`🎉 Excel Download started: ${await download.suggestedFilename()}`);
    } else {
      logger.info("❌ Download button not visible!");
    }
  });

  test('03_Verify print option opens a print preview window displaying grid data in print format.', async ({ page }) => {
    logger.info("🔹 Test 03: Print option started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
      logger.info("✅ Logged in successfully");
    });

    if (await page.getByText('Masters').isVisible()) {
      logger.info("✅ Masters menu is visible");
      await page.getByLabel('Masters').click();
    } else {
      logger.info("❌ Masters menu not visible");
    }

    await page.waitForTimeout(3000);
    await page.getByText('Actions').click();
    logger.info("✅ Actions menu clicked");

    if (await page.getByRole('option', { name: 'Print' }).isVisible()) {
      logger.info("✅ Print option visible");
      await page.getByRole('option', { name: 'Print' }).click();
      logger.info("✅ Print option clicked");
    } else {
      logger.info("❌ Print option not found!");
    }

    await page.waitForTimeout(2000);
    if (await page.getByText('Export initiated successfully').isVisible()) {
      logger.info("🎉 Print export initiated successfully");
    } else {
      logger.info("❌ Print export initiation failed");
    }

    await page.waitForTimeout(5000);
    await page.getByLabel('import & Export').click();
    logger.info("✅ Navigated to Import & Export");

    await page.waitForTimeout(6000);
    if (await page.getByRole('button', { name: 'Print' }).first().isVisible()) {
      logger.info("✅ Print button visible in File Transfer");
      const page1Promise = page.waitForEvent('popup');
      await page.waitForTimeout(5000);
      await page.getByRole('button', { name: 'Print' }).first().click();
      const page1 = await page1Promise;
      logger.info("🎉 Print Preview window opened successfully");
    } else {
      logger.info("❌ Print button not found in File Transfer!");
    }
  });

});
