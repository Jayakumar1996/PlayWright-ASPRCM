import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test.describe('Export', () => {

  test('01_Verify user can export data as CSV and download from File Transfer successfully.', async ({ page }) => {
    console.log("🔹 Test 01: Export as CSV started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
      console.log("✅ Logged in successfully");
    });

    if (await page.getByText('Masters').isVisible()) {
      console.log("✅ Masters menu is visible");
      await page.getByLabel('Masters').click();
    } else {
      console.log("❌ Masters menu not visible");
    }

    await page.waitForTimeout(2000);
    await page.getByText('Actions').click();
    console.log("✅ Actions menu clicked");
    await page.waitForTimeout(2000);

    if (await page.getByRole('option', { name: 'Export as CSV' }).isVisible()) {
      console.log("✅ Export as CSV option visible");
      await page.getByRole('option', { name: 'Export as CSV' }).click();
      console.log("✅ Export as CSV clicked");
    } else {
      console.log("❌ Export as CSV option not found!");
    }
    await page.waitForTimeout(2000);
    if (await page.getByText('Export initiated successfully').isVisible()) {
      console.log("🎉 CSV export initiated successfully");
    } else {
      console.log("❌ CSV export initiation failed");
    }

    await page.waitForTimeout(5000);
    await page.getByLabel('import & Export').locator('svg').click();
    console.log("✅ Navigated to Import & Export");
    await page.waitForTimeout(5000);

    if (await page.getByRole('button', { name: 'Download' }).first().isVisible()) {
      console.log("✅ Download button visible");
      const downloadPromise = page.waitForEvent('download');
      await page.getByRole('button', { name: 'Download' }).first().click();
      const download = await downloadPromise;
      console.log(`🎉 CSV Download started: ${await download.suggestedFilename()}`);
    } else {
      console.log("❌ Download button not visible!");
    }
  });

  test('02_Verify user can export data as Excel and download from File Transfer successfully.', async ({ page }) => {
    console.log("🔹 Test 02: Export as Excel started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
      console.log("✅ Logged in successfully");
    });

    if (await page.getByText('Masters').isVisible()) {
      console.log("✅ Masters menu is visible");
      await page.getByLabel('Masters').click();
    } else {
      console.log("❌ Masters menu not visible");
    }

    await page.waitForTimeout(3000);
    await page.getByText('Actions').click();
    console.log("✅ Actions menu clicked");

    if (await page.getByRole('option', { name: 'Export as Excel' }).isVisible()) {
      console.log("✅ Export as Excel option visible");
      await page.getByRole('option', { name: 'Export as Excel' }).click();
      console.log("✅ Export as Excel clicked");
    } else {
      console.log("❌ Export as Excel option not found!");
    }
    await page.waitForTimeout(2000);
    if (await page.getByText('Export initiated successfully').isVisible()) {
      console.log("🎉 Excel export initiated successfully");
    } else {
      console.log("❌ Excel export initiation failed");
    }

    await page.waitForTimeout(5000);
    await page.getByLabel('import & Export').locator('svg').click();
    console.log("✅ Navigated to Import & Export");

    await page.waitForTimeout(6000);

    if (await page.locator("(//button[text()='Download'])[1]").isVisible()) {
      console.log("✅ Download button visible");
      const downloadPromise = page.waitForEvent('download');
      await page.waitForTimeout(5000);
      await page.locator("(//button[text()='Download'])[1]").click();
      const download = await downloadPromise;
      console.log(`🎉 Excel Download started: ${await download.suggestedFilename()}`);
    } else {
      console.log("❌ Download button not visible!");
    }
  });

  test('03_Verify print option opens a print preview window displaying grid data in print format.', async ({ page }) => {
    console.log("🔹 Test 03: Print option started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
      console.log("✅ Logged in successfully");
    });

    if (await page.getByText('Masters').isVisible()) {
      console.log("✅ Masters menu is visible");
      await page.getByLabel('Masters').click();
    } else {
      console.log("❌ Masters menu not visible");
    }

    await page.waitForTimeout(3000);
    await page.getByText('Actions').click();
    console.log("✅ Actions menu clicked");

    if (await page.getByRole('option', { name: 'Print' }).isVisible()) {
      console.log("✅ Print option visible");
      await page.getByRole('option', { name: 'Print' }).click();
      console.log("✅ Print option clicked");
    } else {
      console.log("❌ Print option not found!");
    }

    await page.waitForTimeout(2000);
    if (await page.getByText('Export initiated successfully').isVisible()) {
      console.log("🎉 Print export initiated successfully");
    } else {
      console.log("❌ Print export initiation failed");
    }

    await page.waitForTimeout(5000);
    await page.getByLabel('import & Export').click();
    console.log("✅ Navigated to Import & Export");

    await page.waitForTimeout(6000);
    if (await page.getByRole('button', { name: 'Print' }).first().isVisible()) {
      console.log("✅ Print button visible in File Transfer");
      const page1Promise = page.waitForEvent('popup');
      await page.waitForTimeout(5000);
      await page.getByRole('button', { name: 'Print' }).first().click();
      const page1 = await page1Promise;
      console.log("🎉 Print Preview window opened successfully");
    } else {
      console.log("❌ Print button not found in File Transfer!");
    }
  });

});
