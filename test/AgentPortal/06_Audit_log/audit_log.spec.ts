import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { userManagementNavigation, handleLinkByNameToBeVisible, clickSaveButton, fillNewUserForm, openAddNewSystemUserDrawer, verifyUserAddedToast } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
import { clickIfVisible, exportAndVerify, exportAndVerifyStatus } from 'utils/global_utils';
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
await exportAndVerify(page, 'Export as Excel', 'asprcmtesting4@twilightitsolutions.com');

  })
  test('AUDIT_TC_03,04: Ensure action time in logs matches actual system action time, Ensure only actions performed by logged-in user are listed under their account and export completion', async ({ page }) => {
await exportAndVerifyStatus(page, 'Export as Excel', 'asprcmtesting4@twilightitsolutions.com');

  })
 });