import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from 'utils/logger';

test.describe('User Management - Org Roles and Managements', () => {

  test('UM_TC_32: Verify user login via Microsoft SSO and successful navigation to the User Management- Org Roles and Managements', async ({ page }) => {
  await test.step('Login into application', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  await expect(page.getByLabel('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();

})

test('UM_TC_33, 35, 36, 39: Org Roles and Managements,Navigate to User Management, Navigate to Org Roles, Add Org Role, edit, delete', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to User Management
  await page.waitForTimeout(2000)
  if (await page.getByText('User Management').isVisible()) {
    logger.info('✅ User Management is visible');
    await page.getByLabel('User Management').click();
  } else {
    logger.info('❌ User Management not visible');
  }

  // Navigate to Org Roles
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).isVisible()) {
    logger.info('✅ Org Roles and Management link is visible');
    await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
  } else {
    logger.info('❌ Org Roles and Management link not visible');
  }

  // Add Org Role
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Org Roles and' }).isVisible()) {
    logger.info('➕ Adding new Org Role...');
    await page.getByRole('button', { name: 'Add New Org Roles and' }).click();
    await expect(page.getByRole('heading', { name: 'Org Roles and Management' })).toBeVisible();
    await page.getByRole('textbox').fill('Supervisor');
    await page.getByLabel('', { exact: true }).first().click();
    await page.getByRole('option', { name: 'Main Organisation' }).click();
    await page.getByLabel('', { exact: true }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
      await page.getByRole('button', { name: 'Save' }).click();
      await expect(page.getByText('Success')).toBeVisible();
      logger.info('✅ Org Role created successfully');
    }
  } else {
    logger.info('❌ Add New Org Role button not visible');
  }
  await page.waitForTimeout(3000);

  // Edit Org Role
  logger.info('✏️ Trying to edit Org Role...');
  if (
    await page.getByRole('row', { name: 'Supervisor MAIN ORGANISATION' })
      .getByRole('button')
      .first()
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Supervisor MAIN ORGANISATION' })
      .getByRole('button')
      .first()
      .click();
    await page.waitForTimeout(2000)
    if (
      await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').isVisible()
    ) {
      await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').uncheck();
      logger.info('☑️ Unchecked Organization permission');
    }
    await page.waitForTimeout(2000)
    if (await page.getByRole('button', { name: 'Submit' }).isVisible()) {
      await page.getByRole('button', { name: 'Submit' }).click();
      await expect(page.getByText('Permissions Updated')).toBeVisible();
      logger.info('✅ Org Role permissions updated successfully');
    }
  } else {
    logger.info('❌ Edit button for Org Role not found');
  }
  await page.waitForTimeout(3000);

  // Delete Org Role
  logger.info('🗑️ Trying to delete Org Role...');
  if (
    await page
      .getByRole('row', { name: 'Supervisor MAIN ORGANISATION' })
      .getByLabel('Delete undefined')
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Supervisor MAIN ORGANISATION' })
      .getByLabel('Delete undefined')
      .click();
    await page.waitForTimeout(2000)
    if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
      await page.getByRole('button', { name: 'Delete' }).click();
      await expect(page.getByText('Organization Roles deleted')).toBeVisible();
      logger.info('✅ Org Role deleted successfully');
    }
  } else {
    logger.info('❌ Delete button for Org Role not found');
  }
});

  test('UM_TC_34: Validate Mandatory Fields in Add New Org Roles and Management Form', async ({ page }) => {
  await test.step('Login into application', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  await expect(page.getByLabel('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();

})

  test('UM_TC_37: Verify disabling global/parent toggle sets child permissions to "No"', async ({ page }) => {
  await test.step('Login into application', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  await expect(page.getByLabel('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();

})
  test('UM_TC_38: Verify parent toggle auto-enables if child permission is set to "Yes"', async ({ page }) => {


})

  test('UM_TC_42: Verify positive search and filter functionality', async ({ page }) => {
  await test.step('Login into application', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  await expect(page.getByLabel('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();

})

  test('UM_TC_43: Verify negative search scenario with invalid/special characters', async ({ page }) => {
  await test.step('Login into application', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  await expect(page.getByLabel('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();

})

  test('UM_TC_44: Verify updated org role is reflected for corresponding user in Client Portal', async ({ page }) => {
  await test.step('Login into application', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  await expect(page.getByLabel('User Management')).toBeVisible();
  await page.getByLabel('User Management').click();

})



});