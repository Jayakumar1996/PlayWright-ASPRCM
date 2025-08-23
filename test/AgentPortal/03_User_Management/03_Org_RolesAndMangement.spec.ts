import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('Org Roles and Managements', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    console.log('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to User Management
  await page.waitForTimeout(2000)
  if (await page.getByText('User Management').isVisible()) {
    console.log('✅ User Management is visible');
    await page.getByLabel('User Management').click();
  } else {
    console.log('❌ User Management not visible');
  }

  // Navigate to Org Roles
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).isVisible()) {
    console.log('✅ Org Roles and Management link is visible');
    await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
  } else {
    console.log('❌ Org Roles and Management link not visible');
  }

  // Add Org Role
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Org Roles and' }).isVisible()) {
    console.log('➕ Adding new Org Role...');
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
      console.log('✅ Org Role created successfully');
    }
  } else {
    console.log('❌ Add New Org Role button not visible');
  }
  await page.waitForTimeout(3000);

  // Edit Org Role
  console.log('✏️ Trying to edit Org Role...');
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
      console.log('☑️ Unchecked Organization permission');
    }
    await page.waitForTimeout(2000)
    if (await page.getByRole('button', { name: 'Submit' }).isVisible()) {
      await page.getByRole('button', { name: 'Submit' }).click();
      await expect(page.getByText('Permissions Updated')).toBeVisible();
      console.log('✅ Org Role permissions updated successfully');
    }
  } else {
    console.log('❌ Edit button for Org Role not found');
  }
  await page.waitForTimeout(3000);

  // Delete Org Role
  console.log('🗑️ Trying to delete Org Role...');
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
      console.log('✅ Org Role deleted successfully');
    }
  } else {
    console.log('❌ Delete button for Org Role not found');
  }
});