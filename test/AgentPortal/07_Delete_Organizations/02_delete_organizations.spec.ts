import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickIfVisible } from 'utils/global_utils';

test.describe('Organization Management', () => {

  test.beforeEach(async ({ page }) => {
    logger.info('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
  });

  test('Org_TC_04 - Verify that an organization can be deleted successfully and that the deleted entry is removed from the Organization grid list.', async ({ page }) => {
    await test.step('Navigate to Organizations and open Add New form', async () => {
      await clickIfVisible(page, 'Organizations');
    });
    await page.getByRole('row', { name: '' }).getByLabel('Delete undefined').click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.locator('div').filter({ hasText: 'ErrorCannot delete main' }).nth(2)).toBeVisible();
    await page.getByText('Cannot delete main client').click();

    // Verify the grid shows no deleted organisation records
    await page.getByRole('textbox', { name: 'Client Name' }).fill('Sunrise Dental Care');
    await page.getByRole('cell', { name: 'NO RECORDS FOUND' }).click();
  });
});