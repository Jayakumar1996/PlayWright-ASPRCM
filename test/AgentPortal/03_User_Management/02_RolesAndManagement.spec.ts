import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount, loginWithMicrosoftAnotherAccount, logoutUser, navigateToLoginPage, selectOrgSubOrgProcess } from 'utils/AgentPortal_utils/authUtils';
import { clickEditButtonForRow, clickEditRoleButtonByIndex, clickSubmitButton, navigateToRolesPage, recheckPermissionDuringRoleEdit, submitPermissionChanges, uncheckPermissionAndSubmit, uncheckPermissionsByLabels, verifyRolesLinkVisible } from 'utils/AgentPortal_utils/UserManagement_utils/rolesAndManagements_utils';
import { searchUserByNameAndExpectNoRecords, userManagementNavigation } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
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

    //Search by admin in name field and asertion
    await page.getByRole('textbox', { name: 'Name' }).click();
    await page.getByRole('textbox', { name: 'Name' }).fill('Admin');
    await expect(page.locator('tbody')).toContainText('Sub Admin');
    await expect(page.locator('tbody')).toContainText('Management');
    await expect(page.locator('tbody')).toContainText('Active');
    await expect(page.locator('tbody')).toContainText('Admin');
    await expect(page.locator('tbody')).toContainText('Management');
    await expect(page.locator('tbody')).toContainText('Active');
    await page.reload();

    //Search by category and asertion
    await page.getByRole('textbox', { name: 'Category' }).click();
    await page.getByRole('textbox', { name: 'Category' }).fill('Operation');
    await expect(page.locator('tbody')).toContainText('Manager');
    await expect(page.locator('tbody')).toContainText('Supervisor');
    await expect(page.locator('tbody')).toContainText('Agent');
    await page.reload();


    //filter by inactive in status column
    await page.locator('select').selectOption('false');
    await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
    await page.reload();

  })

  test('UM_TC_17: Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await navigateToRolesPage(page);
    await searchUserByNameAndExpectNoRecords(page, ';-');
  })

  test('UM_TC_18: Verify updated role is reflected for corresponding user in Agent Portal', async ({ page }) => {
    await navigateToRolesPage(page);

    //update role
    await clickEditButtonForRow(page, 'QC Agent Audit 10-08-2025 28-');

    await uncheckPermissionsByLabels(page, [
      'Roles And Managements',
      'Org Roles And Managements'
    ]);

    //save
    await clickSubmitButton(page);

    //logout
    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');

    //login as updated role user and check it is reflected
    await navigateToLoginPage(page);
    const email = 'asprcmtesting8@twilightitsolutions.com';
    const password = 'SmartWork@123';
    await loginWithMicrosoftAnotherAccount(page, email, password);
    await selectOrgSubOrgProcess(page, 'Acme Technologies Pvt. Ltd.', 'MedCare Health Services', 'Provider Credentialing');
    await userManagementNavigation(page);
    await navigateToRolesPage(page);

    //verify these module not present so click should not happen
    await clickEditButtonForRow(page, 'QC Agent Audit 10-08-2025 28-');

    //verify these module not present
    // await expect(page.getByRole('link', { name: 'rolesManagementIcon Roles and' })).not.toBeVisible();
    // await expect(page.getByRole('link', { name: 'orgRolesIcon Org Roles and' })).not.toBeVisible();
  })

  test('UM_TC_19: Verify the UI is displayed as per Figma', async ({ page }) => {
    await navigateToRolesPage(page);
await expect(page.getByText('Roles', { exact: true })).toBeVisible();
await expect(page.getByText('Records Found')).toBeVisible();
await expect(page.getByText('Name↑')).toBeVisible();
await expect(page.getByText('Category↑')).toBeVisible();
await expect(page.getByText('Created At↑')).toBeVisible();
await expect(page.getByText('Updated At↑')).toBeVisible();
await expect(page.getByText('Is Active↑')).toBeVisible();
await expect(page.getByText('Action')).toBeVisible();

  })
  test('UM_TC_21: Verify disabling global/parent toggle sets child permissions to "No"', async ({ page }) => {
    await navigateToRolesPage(page);

    await page.getByRole('row', { name: 'QC Agent Audit 10-08-2025 28-' }).getByRole('button').click();
    await expect(page.getByRole('button', { name: 'User Management' }).getByRole('checkbox')).toBeVisible();
    await page.getByRole('button', { name: 'User Management' }).getByRole('checkbox').uncheck();
    
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - paragraph: System Users
      - checkbox
      - paragraph: Add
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
      - paragraph: Delete
      - radiogroup:
        - radio "Yes"
        - text: "Yes"
        - radio "No" [checked]
        - text: "No"
      - paragraph: Roles And Managements
      - checkbox
      - paragraph: Edit
      - radiogroup:
        - radio "Yes"
        - text: "Yes"
        - radio "No" [checked]
        - text: "No"
      - paragraph: Org Roles And Managements
      - checkbox
      - paragraph: Add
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
      - paragraph: Delete
      - radiogroup:
        - radio "Yes"
        - text: "Yes"
        - radio "No" [checked]
        - text: "No"
      `);

      //undoing changes and save

      await page.getByRole('button', { name: 'User Management' }).getByRole('checkbox').check();
      await page.getByRole('button', { name: 'Submit' }).click();
      await expect(page.getByText('Permissions Updated')).toBeVisible();

  })
  test('UM_TC_22: Verify parent module toggle turned off automaticaly visibility when sub parent toggle is is disabled', async ({ page }) => {
    await navigateToRolesPage(page);

    await page.getByRole('row', { name: 'QC Agent Audit 10-08-2025 29-' }).getByRole('button').click();
    await page.locator('div').filter({ hasText: /^System Users$/ }).getByRole('checkbox').uncheck();
    await page.locator('div').filter({ hasText: /^Roles And Managements$/ }).getByRole('checkbox').uncheck();
    await page.locator('div').filter({ hasText: /^Org Roles And Managements$/ }).getByRole('checkbox').uncheck();

  })
  test('UM_TC_23: Verify parent toggle auto-enables if child permission is set to "Yes"', async ({ page }) => {
    await navigateToRolesPage(page);

  })

  test('UM_TC_25: Verify drawer collapses when global parent toggle is turned off', async ({ page }) => {
    await navigateToRolesPage(page);

  })

  test('UM_TC_27: Verify Import toggle exists for CPT, Action & Status, Exception modules', async ({ page }) => {
    await navigateToRolesPage(page);


  })

  test('UM_TC_28: Enable "All Tickets" in Provider Credentials → Verify visibility in UI', async ({ page }) => {
    await navigateToRolesPage(page);


  })

  test('UM_TC_30: Verify module visibility with at least one sub-permission set to "Yes" and parent toggle is on', async ({ page }) => {
    await navigateToRolesPage(page);


  })

  test('UM_TC_31: Verify module invisibility if all sub-permissions are set to "No" and parent toggle is off', async ({ page }) => {
    await navigateToRolesPage(page);


  })


});