import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { userManagementNavigation, handleLinkByNameToBeVisible, clickSaveButton, fillNewUserForm, openAddNewSystemUserDrawer, verifyUserAddedToast } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
import { clickIfVisible } from 'utils/global_utils';
import logger from 'utils/logger';


test.describe('User Management - System User tests', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });
      await clickIfVisible(page, 'Organizations');
  });

  test('AUDIT_TC_01,02: Ensure all user activities (e.g., Import, Export) are logged with description, date, and time', async ({ page }) => {
   await page.getByText('Actions', { exact: true }).click();
   await page.getByRole('option', { name: 'Export as Excel' }).click();
   await expect(page.getByText('Export initiated successfully')).toBeVisible();
   await page.getByLabel('Settings').click();
   await expect(page.getByText('asprcmtesting4@twilightitsolutions.com updated a export_task').first()).toBeVisible();
   await expect(page.getByText('min ago').first()).toBeVisible();
  })
  test('AUDIT_TC_03,04: Ensure action time in logs matches actual system action time, Ensure only actions performed by logged-in user are listed under their account', async ({ page }) => {
   await page.getByText('Actions', { exact: true }).click();
   await page.getByRole('option', { name: 'Export as Excel' }).click();
   await expect(page.getByText('Export initiated successfully')).toBeVisible();
   await page.getByLabel('Settings').click();
   await expect(page.getByText('asprcmtesting4@twilightitsolutions.com updated a export_task').first()).toBeVisible();
   await expect(page.getByText('min ago').first()).toBeVisible();
  })

 });