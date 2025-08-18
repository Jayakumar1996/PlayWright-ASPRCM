import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';


test.describe('Export', () => {

test('01_Verify user can export data as CSV and download from File Transfer successfully.', async ({ page }) => {
  await test.step('Login', async () => {
          await loginWithMicrosoftAccount(page);
      });
  await expect(page.getByText('Masters')).toBeVisible();
  await page.getByLabel('Masters').click();
  await page.getByText('Actions').click();

  await expect(page.getByRole('option', { name: 'Export as CSV' })).toBeVisible();
    //await page.waitForTimeout(5000);
  await page.getByRole('option', { name: 'Export as CSV' }).click();
  await expect(page.getByText('Export initiated successfully')).toBeVisible();
  await page.waitForTimeout(5000);
  await page.getByLabel('import & Export').locator('svg').click();
  await expect(page.getByRole('button', { name: 'Download' }).first()).toBeVisible();
  const downloadPromise = page.waitForEvent('download');
  await page.getByRole('button', { name: 'Download' }).first().click();
  const download = await downloadPromise;
});
  
test('02_Verify user can export data as Excel and download from File Transfer successfully.', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
          await loginWithMicrosoftAccount(page);
      });
  await expect(page.getByText('Masters')).toBeVisible();
  await page.getByLabel('Masters').click();
  await page.getByText('Actions').click();

  
  await expect(page.getByRole('option', { name: 'Export as Excel' })).toBeVisible();
  await page.getByRole('option', { name: 'Export as Excel' }).click();
  await expect(page.getByText('Export initiated successfully')).toBeVisible();
  await page.getByLabel('import & Export').locator('svg').click();
  await expect(page.getByRole('row', { name: 'Exp-842421 Export 18-08-2025' }).getByRole('button').first()).toBeVisible();
  const download3Promise = page.waitForEvent('download');
  await page.getByRole('row', { name: 'Exp-842421 Export 18-08-2025' }).getByRole('button').first().click();
  const download3 = await download3Promise;

});

test('03_Verify print option opens a print preview window displaying grid data in print format.', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
          await loginWithMicrosoftAccount(page);
      });
  await expect(page.getByText('Masters')).toBeVisible();
  await page.getByLabel('Masters').click();
  await page.getByText('Actions').click();

 
  await expect(page.getByRole('option', { name: 'Print' })).toBeVisible();
  await page.getByRole('option', { name: 'Print' }).click();
  await expect(page.getByText('Export initiated successfully')).toBeVisible();
  await page.getByLabel('import & Export').click();
  await expect(page.getByRole('button', { name: 'Print' }).first()).toBeVisible();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('button', { name: 'Print' }).first().click();
  const page1 = await page1Promise;


});

});
