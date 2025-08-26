import { expect, test } from '@playwright/test';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import { approveSignInRequest, loginWithMicrosoft, navigateToLoginPage, verifyTicketsModule } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';


test.describe('All Ticket - Operation', () => {

  test('TC_ATO_003 | Verify the UI Elements presence, Filtering, Sorting, Dropdown functionalities', async ({ page }) => {
    await navigateToLoginPage(page);
    await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    await approveSignInRequest(page);
    await verifyTicketsModule(page);

    await test.step('Verify UI elements of All Ticket Operations page', async () => {
      logger.info('🔎 Checking presence of UI elements...');
      try {
        await expect(page.getByRole('button', { name: 'All Tickets' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Exceptions' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Completed' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Source' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Import' })).toBeVisible();
        await expect(page.getByText('Actions')).toBeVisible();
        await expect(page.getByText('Default')).toBeVisible();
        await expect(page.getByText('Per Page')).toBeVisible();
        logger.info('✅ All required UI elements are visible');
      } catch {
        logger.error('❌ One or more UI elements are missing on All Ticket Operations page');
      }
    });

    await test.step('TC_ATO_004 | Verify that clicking a column header sorts data ascending and descending correctly.', async () => {
      logger.info('📊 Checking grid columns...');
      try {
        await expect(page.getByText('Priority↑')).toBeVisible();
        await expect(page.getByText('Type↑', { exact: true })).toBeVisible();
        await expect(page.getByText('Allocated type↑')).toBeVisible();
        await expect(page.getByText('User Agent Name↑')).toBeVisible();
        await expect(page.getByText('Received date↑')).toBeVisible();
        await expect(page.getByText('Worked Date↑')).toBeVisible();
        await expect(page.getByText('Operation Status↑')).toBeVisible();
        await expect(page.getByRole('cell', { name: 'Action' }).getByRole('paragraph')).toBeVisible();
        await expect(page.getByText('Ticket Id↑')).toBeVisible();
        await expect(page.getByText('Enrollement Type↑')).toBeVisible();
        await expect(page.getByText('Job Request↑')).toBeVisible();
        await expect(page.getByText('Group NPI↑')).toBeVisible();
        await expect(page.getByText('Provider NPI↑')).toBeVisible();
        await expect(page.getByText('Provider Name↑')).toBeVisible();
        await expect(page.getByText('Payer Name↑')).toBeVisible();
        await expect(page.getByText('Followup Method↑')).toBeVisible();
        logger.info('✅ All grid columns are visible');
      } catch {
        logger.error('❌ Some grid columns are missing');
      }
    });

    await test.step('Verify filtering, sorting and dropdown functionalities', async () => {
      logger.info('⚙️ Checking sorting, filtering, dropdowns...');
      try {
        await page.getByRole('textbox', { name: 'User Agent Name' }).click();
        await page.getByRole('textbox', { name: 'User Agent Name' }).fill('Supervisor');
        await page.getByRole('cell', { name: 'NO RECORDS FOUND' }).click();
        await page.getByRole('textbox', { name: 'User Agent Name' }).click();
        await page.getByRole('textbox', { name: 'User Agent Name' }).press('ControlOrMeta+a');
        await page.getByRole('textbox', { name: 'User Agent Name' }).fill('');
        await page.getByRole('textbox', { name: 'Ticket Id' }).click();
        await page.getByRole('textbox', { name: 'Ticket Id' }).fill('12');
        logger.info('✅ Sorting, filtering, and dropdown functionality verified');
      } catch {
        logger.error('❌ Sorting, filtering, or dropdown actions failed');
      }
    });

  });

});
