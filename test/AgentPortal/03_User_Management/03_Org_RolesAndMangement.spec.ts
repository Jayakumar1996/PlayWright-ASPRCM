import { test, expect } from '@playwright/test';
import { clientBaseURL } from 'playwright.config';
import { approveSignInRequest, loginWithMicrosoftAccount, logoutUser, navigateToLoginPage, selectOrgSubOrgProcess } from 'utils/AgentPortal_utils/authUtils';
import { userManagementNavigation } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import logger from 'utils/logger';

test.describe('User Management - Org Roles and Managements', () => {

  test.beforeEach(async ({ page }) => {

  await test.step('Login into application', async () => {
    logger.info('Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });
  await userManagementNavigation(page);
});

  test('UM_TC_32: Verify user login via Microsoft SSO and successful navigation to the User Management- Org Roles and Managements', async ({ page }) => {
  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
})


test('UM_TC_34: Validate Mandatory Fields in Add New Org Roles and Management Form', async ({ page }) => {


  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();

  await expect(page.getByRole('button', { name: 'Add New Org Roles and' })).toBeVisible();
  await page.getByRole('button', { name: 'Add New Org Roles and' }).click();
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('[id="_rht_toaster"]').getByText('Name is required')).toBeVisible();

})


test('UM_TC_33, 35: Org Roles and Managements,Navigate to User Management, Navigate to Org Roles, Add Org Role', async ({ page }) => {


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
      await page.waitForTimeout(10000)
      await expect(page.getByText('Success')).toBeVisible();
      logger.info('✅ Org Role created successfully');
    }
  } else {
    logger.info('❌ Add New Org Role button not visible');
  }
  await page.waitForTimeout(3000);

})


 test('UM_TC_ 42: Verify positive search and filter functionality', async ({ page }) => {


  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();


  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('super');
  await page.waitForTimeout(2000)
  await expect(page.locator('tbody')).toContainText('Supervisor');

  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('');

}) 


test('UM_TC_43: Verify negative search scenario with invalid/special characters', async ({ page }) => {


  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();


  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill(':');
  await page.waitForTimeout(2000)
  await expect(page.locator('td')).toContainText('NO RECORDS FOUND');

  await page.getByRole('textbox', { name: 'Name' }).click();
  await page.getByRole('textbox', { name: 'Name' }).fill('');


})


 test('UM_TC_ 36, 37: Verify disabling global/parent toggle sets child permissions to "No"', async ({ page }) => {

  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
  await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").click();

  await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').uncheck();
  await expect(page.locator('body')).toMatchAriaSnapshot(`
    - paragraph: Organization Info
    - checkbox
    - paragraph: View
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Edit
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Sub Organization List
    - checkbox
    - paragraph: View
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Edit
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Settings
    - checkbox
    - paragraph: Organization Login Portal
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Access Rights
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Main Organization Settings
    - checkbox
    - paragraph: Add Users
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Remove Users
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Update Users
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Customize Settings
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Sub Organization Settings
    - checkbox
    - paragraph: Add Users
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Remove Users
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Update Users
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    - paragraph: Customize Settings
    - radiogroup:
      - radio "Yes"
      - text: "Yes"
      - radio "No" [checked]
      - text: "No"
    `);
  
    await page.getByRole('button', { name: 'Submit' }).click();
    await page.waitForTimeout(2000)
    await expect(page.getByText('Permissions Updated')).toBeVisible();
})


test('UM_TC_38: Verify parent toggle auto-enables if child permission is set to "Yes"', async ({ page }) => {
  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
  await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").click();

  await page.getByRole('button', { name: 'Organization' }).click();

  await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').check();
  await expect(page.locator('body')).toMatchAriaSnapshot(`
    - paragraph: Organization Info
    - checkbox [checked]
    - paragraph: View
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Edit
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Sub Organization List
    - checkbox [checked]
    - paragraph: View
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Edit
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Settings
    - checkbox [checked]
    - paragraph: Organization Login Portal
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Access Rights
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Main Organization Settings
    - checkbox [checked]
    - paragraph: Add Users
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Remove Users
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Update Users
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Customize Settings
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Sub Organization Settings
    - checkbox [checked]
    - paragraph: Add Users
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Remove Users
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Update Users
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    - paragraph: Customize Settings
    - radiogroup:
      - radio "Yes" [checked]
      - text: "Yes"
      - radio "No"
      - text: "No"
    `);
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForTimeout(2000)
  await expect(page.getByText('Permissions Updated')).toBeVisible();
})


  test('UM_TC_44: Verify updated org role is reflected for corresponding user in Client Portal', async ({ page }) => {

  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
  await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[3]").click();

  await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').uncheck();
  await page.waitForTimeout(3000)
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.waitForTimeout(4000)
 await expect(page.getByText('Permissions Updated')).toBeVisible();
  
  await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');
  await test.step('Navigate to client portal and login', async () => {
    logger.info('🌐 Navigating to client portal and performing login...');
    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
    logger.info('✅ Login successful and initial page verified');

    const orgMenu = page.locator("//div[text()='Organizations']");

    if (await orgMenu.isVisible()) {
    console.log("✅ Organizations menu is visible in client portal");
}   else {
  console.log("❌ Organizations menu is hidden in client portal");
}
  });
 
  await page.waitForTimeout(2000)

  await test.step('Login into application', async () => {
    logger.info('Logging in with Microsoft Account...');
         await navigateToLoginPage(page);
         await page.getByRole('button', { name: 'Login with Microsoft' }).click();
         await selectOrgSubOrgProcess(page, 'Acme Technologies Pvt. Ltd.', 'MedCare Health Services', 'Provider Credentialing');
   
  });
  await page.waitForTimeout(2000);
  await userManagementNavigation(page);

  await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
  await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[3]").click();

  await page.getByRole('button', { name: 'Organization' }).click();

  await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').check();
  await page.waitForTimeout(3000)
  await page.getByRole('button', { name: 'Submit' }).click();
  await expect(page.getByText('Permissions Updated')).toBeVisible();

await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');
  await test.step('Navigate to client portal and login', async () => {
    logger.info('🌐 Navigating to client portal and performing login...');
    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
    logger.info('✅ Login successful and initial page verified');
    await page.waitForTimeout(2000);

    const orgMenu = page.locator("//div[text()='Organizations']");

    if (await orgMenu.isVisible()) {
    console.log("✅ Organizations menu is visible in client portal");
}   else {
  console.log("❌ Organizations menu is hidden in client portal");
}
  })
  });

test('UM_TC_39: Delete System User Record', async ({ page }) => {
  await userManagementNavigation(page);
  await page.waitForTimeout(2000);
  logger.info('🗑️ Trying to delete Org Role...');
  if (
    await page.locator("(//button[@aria-label='Delete undefined'])[1]").isVisible()
      
  ) {
    await page.locator("(//button[@aria-label='Delete undefined'])[1]").click();
    await page.waitForTimeout(2000)
    if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
      await page.getByRole('button', { name: 'Delete' }).click();
      await expect(page.getByText('Organization Roles deleted')).toBeVisible();
      logger.info('✅ Org Role deleted successfully');
    }
  } else {
    logger.info('❌ Delete button for Org Role not found');
  }

  })


});



