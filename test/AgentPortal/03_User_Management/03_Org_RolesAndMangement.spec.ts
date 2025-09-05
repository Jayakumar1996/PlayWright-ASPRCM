import { test, expect } from '@playwright/test';
import { clientBaseURL } from 'playwright.config';
import { approveSignInRequest, loginWithMicrosoftAccount, logoutUser, navigateToLoginPage, selectOrgSubOrgProcess, staySignedIn } from 'utils/AgentPortal_utils/authUtils';
import { clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { addNewOrgRole, clearSearchTextbox, clickAddButtonIfVisible, clickFirstButtonInRow, deleteRowAndVerify, searchAndVerifyText, verifyAriaSnapshotWithChecked, verifyOrganizationsMenuVisibilityNo, verifyOrganizationsMenuVisibilityYes, verifyToasterMessage } from 'utils/AgentPortal_utils/UserManagement_utils/org_rolesAndManagements_utils';
import { checkModuleCheckbox, clickModuleButton, submitPermissionChanges, uncheckCheckboxWithWait, verifyAriaSnapshot } from 'utils/AgentPortal_utils/UserManagement_utils/rolesAndManagements_utils';
import { clickSaveButton, userManagementNavigation } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import { searchAndVerify, verifySuccessMessage } from 'utils/global_utils';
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
    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
  })


  test('UM_TC_34: Validate Mandatory Fields in Add New Org Roles and Management Form', async ({ page }) => {
    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    await clickAddButtonIfVisible(page, 'Add New Org Roles and');
    await clickSaveButton(page);
    await verifyToasterMessage(page, 'Name is required');

  })


  test('UM_TC_33, 35: Org Roles and Managements,Navigate to User Management, Navigate to Org Roles, Add Org Role', async ({ page }) => {
    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    await clickAddButtonIfVisible(page, 'Add New Org Roles and');
    await addNewOrgRole(page, 'Supervisor', 'Main Organisation', 'Active');
    await clickSaveButton(page);
    await verifySuccessMessage(page, 'Success');


  })


  test('UM_TC_ 42: Verify positive search and filter functionality', async ({ page }) => {
    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    // Enter search text and verify
    await searchAndVerifyText(page, 'Name', 'super', 'Supervisor');

    // Clear the search textbox
    await clearSearchTextbox(page, 'Name');
  })


  test('UM_TC_43: Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    // Enter search text and verify
    await searchAndVerifyText(page, 'Name', ':-', 'NO RECORDS FOUND');

    // Clear the search textbox
    await clearSearchTextbox(page, 'Name');
  })


  test('UM_TC_ 36, 37: Verify disabling global/parent toggle sets child permissions to "No"', async ({ page }) => {

    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    await clickFirstButtonInRow(page, 'Supervisor MAIN ORGANISATION');
    // await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').uncheck();
    await uncheckCheckboxWithWait(page, 'Organization');

    const snapshot = `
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
      ...
      `; // continue the full snapshot text

    await verifyAriaSnapshot(page, snapshot);
    await submitPermissionChanges(page);

  })


  test('UM_TC_38: Verify parent toggle auto-enables if child permission is set to "Yes"', async ({ page }) => {
    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    await clickFirstButtonInRow(page, 'Supervisor MAIN ORGANISATION');
    await clickModuleButton(page, 'Organization');

    await checkModuleCheckbox(page, 'Organization');

    const snapshotWithChecked = `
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
      ...
      `; // continue the full snapshot including all checked states

    await verifyAriaSnapshotWithChecked(page, snapshotWithChecked);
    await submitPermissionChanges(page);

  })


  test('UM_TC_44: Verify updated org role is reflected for corresponding user in Client Portal', async ({ page }) => {

    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    // await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[3]").click();
    await clickFirstButtonInRow(page, 'Supervisor MAIN ORGANISATION');
    await uncheckCheckboxWithWait(page, 'Organization');
    const snapshot = `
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
      ...
      `; // continue the full snapshot text

    await page.getByRole('button', { name: 'Organization' }).getByRole('checkbox').uncheck();
    await page.waitForTimeout(3000)
    await submitPermissionChanges(page);


    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');
    await test.step('Navigate to client portal and login', async () => {
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');

      await verifyOrganizationsMenuVisibilityNo(page);
      await page.waitForTimeout(2000)
    });
    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await navigateToLoginPage(page);
      await page.getByRole('button', { name: 'Login with Microsoft' }).click();
      await page.locator('[data-test-id="asprcmtesting4@twilightitsolutions.com"]').click();
      await page.getByRole('textbox', { name: 'Enter the password for' }).fill('SmartWork@123');
      await page.getByRole('button', { name: 'Sign in' }).click();
      await staySignedIn(page);
      await selectOrgSubOrgProcess(page, 'Acme Technologies Pvt. Ltd.', 'MedCare Health Services', 'Provider Credentialing');

    });
    await page.waitForTimeout(2000);
    await userManagementNavigation(page);

    // await page.getByRole('link', { name: 'orgRolesIcon Org Roles and' }).click();
    // await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[3]").click();

    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    await clickFirstButtonInRow(page, 'Supervisor MAIN ORGANISATION');

    // await page.getByRole('button', { name: 'Organization' }).click();
    await clickModuleButton(page, 'Organization');

    await checkModuleCheckbox(page, 'Organization');
    const snapshotWithChecked = `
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
      ...
      `;
    await submitPermissionChanges(page);


    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');
    await test.step('Navigate to client portal and login', async () => {
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
      await page.waitForTimeout(2000);
      await verifyOrganizationsMenuVisibilityYes(page);

    })

  });

  test('UM_TC_39: Delete System User Record', async ({ page }) => {
    await userManagementNavigation(page);
    await clickLinkIfVisible(page, 'orgRolesIcon Org Roles and');
    await page.waitForTimeout(2000);
    await deleteRowAndVerify(page, 'Supervisor MAIN ORGANISATION', 'Organization Roles deleted successfully.');


  })


});



