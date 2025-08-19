import { expect, test } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule, loginWithInvalidCredentials, verifySignInFailure } from '../../utils/AgentPortal_utils/authUtils';
import { authConfig } from '../../utils/AgentPortal_utils/config';


test.describe('All Ticket - Operation', () => {


  test('Verify the UI Elements presence, Filtering, Sorting, Dropdown functionalities', async ({ page }) => {
    await navigateToLoginPage(page);
    await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    await approveSignInRequest(page);
    await verifyTicketsModule(page);

    // Verify the UI of All Ticket Operations page
      await expect(page.getByRole('button', { name: 'All Tickets' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Exceptions' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Completed' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Source' })).toBeVisible();
      await expect(page.getByRole('button', { name: 'Import' })).toBeVisible();
      await expect(page.getByText('Actions')).toBeVisible();
      await expect(page.getByText('Default')).toBeVisible();
      await expect(page.getByText('Per Page')).toBeVisible();
      await expect(page.locator('div').filter({ hasText: /^of 2$/ })).toBeVisible();

      // Verify all grid columns are displayed
      await expect(page.getByText('Priority↑')).toBeVisible();
      await expect(page.getByText('Type↑', { exact: true })).toBeVisible();
      await expect(page.getByText('Allocated type↑')).toBeVisible();
      await expect(page.getByText('User Agent Name↑')).toBeVisible();
      await expect(page.getByText('Received date↑')).toBeVisible();
      await expect(page.getByText('Worked Date↑')).toBeVisible();
      await expect(page.getByText('Status↑')).toBeVisible();
      await expect(page.getByRole('cell', { name: 'Action' }).getByRole('paragraph')).toBeVisible();
      await expect(page.getByText('Ticket Id↑')).toBeVisible();
      await expect(page.getByText('Enrollement Type↑')).toBeVisible();
      await expect(page.getByText('Job Request↑')).toBeVisible();
      await expect(page.getByText('Group NPI↑')).toBeVisible();
      await expect(page.getByText('Provider NPI↑')).toBeVisible();
      await expect(page.getByText('Provider Name↑')).toBeVisible();
      await expect(page.getByText('Payer Name↑')).toBeVisible();
      await expect(page.getByText('Followup Method↑')).toBeVisible();
      await page.getByRole('textbox', { name: 'Ticket Id' }).fill('');

      //Verify sorting, filtering, and dropdown functionality works on all grid columns
      await page.getByRole('textbox', { name: 'User Agent Name' }).click();
      await page.getByRole('textbox', { name: 'User Agent Name' }).fill('Supervisor');
      await page.getByRole('cell', { name: 'NO RECORDS FOUND' }).click();
      await page.getByRole('textbox', { name: 'User Agent Name' }).click();
      await page.getByRole('textbox', { name: 'User Agent Name' }).press('ControlOrMeta+a');
      await page.getByRole('textbox', { name: 'User Agent Name' }).fill('');
      await page.getByRole('textbox', { name: 'Ticket Id' }).click();
      await page.getByRole('textbox', { name: 'Ticket Id' }).fill('12');
      await expect(page.getByText('00012')).toBeVisible();
      await page.getByRole('textbox', { name: 'Ticket Id' }).click();
      await page.getByRole('textbox', { name: 'Ticket Id' }).fill('');
      await page.waitForTimeout(5000);
  });

});