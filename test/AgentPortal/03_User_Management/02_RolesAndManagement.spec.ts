import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { clickEditRoleButtonByIndex, navigateToRolesPage, recheckPermissionDuringRoleEdit, submitPermissionChanges, uncheckPermissionAndSubmit, verifyRolesLinkVisible } from 'utils/AgentPortal_utils/UserManagement_utils/rolesAndManagements_utils';
import { userManagementNavigation } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
import logger from 'utils/logger';


test.beforeEach(async ({ page }) => {

  await test.step('Login into application', async () => {
    logger.info('Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });
  await userManagementNavigation(page);
});

test.describe('User Management - Roles and Management tests', () => {

  test('UM_TC_12: Verify user login via Microsoft SSO and successful navigation to the User Management from header.', async ({ page }) => {

    await verifyRolesLinkVisible(page);

  })

  test('UM_TC_13, 26: Verify Editing an existing Roles & Management record and ensure the grid view updates the modified values accordingly.', async ({ page }) => {

    // Navigate to Roles Management
    await navigateToRolesPage(page);
    // Edit role
    await clickEditRoleButtonByIndex(page);
    await uncheckPermissionAndSubmit(page); // uses default: 'Cpt Dictonary'
    // Again Edit
    await recheckPermissionDuringRoleEdit(page); // uses defaults
    await submitPermissionChanges(page);
  });



  test('UM_TC_16: Verify positive search and filter functionality', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_17: Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_18: Verify updated role is reflected for corresponding user in Agent Portal', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_19: Verify the UI is displayed as per Figma', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })
  test('UM_TC_21: Verify disabling global/parent toggle sets child permissions to "No"', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })
  test('UM_TC_22: Verify module visibility when parent toggle is enabled', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })
  test('UM_TC_23: Verify parent toggle auto-enables if child permission is set to "Yes"', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_25: Verify drawer collapses when global parent toggle is turned off', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_27: Verify Import toggle exists for CPT, Action & Status, Exception modules', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_28: Enable "All Tickets" in Provider Credentials → Verify visibility in UI', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_30: Verify module visibility with at least one sub-permission set to "Yes" and parent toggle is on', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })

  test('UM_TC_31: Verify module invisibility if all sub-permissions are set to "No" and parent toggle is off', async ({ page }) => {
    await test.step('Login into application', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByLabel('User Management')).toBeVisible();
    await page.getByLabel('User Management').click();

  })


});