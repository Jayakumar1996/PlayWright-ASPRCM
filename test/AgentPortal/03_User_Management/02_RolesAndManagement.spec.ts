import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount, loginWithMicrosoftAnotherAccount, logoutUser, navigateToLoginPage, selectOrgSubOrgProcess } from 'utils/AgentPortal_utils/authUtils';
import { clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { checkModuleCheckbox, clickActionAndVerifyOption, clickEditButtonForRow, clickEditRoleButtonByIndex, clickModuleButton, clickRadioButton, clickSubmitButton, closeActionMenu, filterByInactiveStatusAndCheckNoRecords, navigateToRolesPage, recheckPermissionDuringRoleEdit, searchByFieldAndAssert, submitPermissionChanges, uncheckCheckboxWithWait, uncheckModuleAndVerifySnapshot, uncheckModuleCheckbox, uncheckPermissionAndSubmit, uncheckPermissionsByLabels, verifyAndCheckCheckbox, verifyAriaSnapshot, verifyButtonsPresence, verifyLinksNotVisible, verifyPageTextsVisible, verifyRolesLinkVisible } from 'utils/AgentPortal_utils/UserManagement_utils/rolesAndManagements_utils';
import { searchUserByNameAndExpectNoRecords, userManagementNavigation } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
import { clickIfVisible, validateAllColumnSorting, verifyPagination, verifyTicketsButtonsPresence } from 'utils/global_utils';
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

  test('UM_TC_14: Verify Pagination Functionality in System Users Grid', async ({ page }) => {
    await verifyPagination(page, ['25', '50', '100', '250', '500']);

  })

  test('UM_TC_15: Validate the  sorting functionality for existing system user record entries.', async ({ page }) => {
    await page.waitForTimeout(4000);
    await validateAllColumnSorting(page, 'table.small', 2);
  })
  test('UM_TC_16: Verify positive search and filter functionality', async ({ page }) => {
    await navigateToRolesPage(page);

    // Search by Name
    await searchByFieldAndAssert(page, 'Name', 'Sub Admin', ['Sub Admin', 'Management', 'Active', 'Admin']);
    // Search by Category
    await searchByFieldAndAssert(page, 'Category', 'Operation', ['Manager', 'Supervisor', 'Agent']);
    //filter by inactive in status column
    await filterByInactiveStatusAndCheckNoRecords(page);

  })

  test('UM_TC_17: Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await navigateToRolesPage(page);
    await searchUserByNameAndExpectNoRecords(page, ';-');
  })

  test('UM_TC_18, 24: Verify updated role is reflected for corresponding user in Agent Portal', async ({ page }) => {
    await navigateToRolesPage(page);

    //update role
    await clickEditButtonForRow(page, '(//button[@class="p-1 text-blue-600 hover:text-blue-800"])[4]');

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
    // await clickEditButtonForRow(page, '(//button[@class="p-1 text-blue-600 hover:text-blue-800"])[4]');

    //verify these module not present
    await verifyLinksNotVisible(page, [
      'rolesManagementIcon Roles and',
      'orgRolesIcon Org Roles and'
    ]);

  })

  test('UM_TC_19: Verify the UI is displayed as per Figma', async ({ page }) => {
    await navigateToRolesPage(page);
    await verifyPageTextsVisible(page, [
      'Roles',
      'Records Found',
      'Name↑',
      'Category↑',
      'Created At↑',
      'Updated At↑',
      'Is Active↑',
      'Action'
    ]);


  })
  test('UM_TC_21: Verify disabling global/parent toggle sets child permissions to "No"', async ({ page }) => {
    await navigateToRolesPage(page);
    // Edit role
    await clickEditRoleButtonByIndex(page);
    // await page.getByRole('row', { name: 'QC Agent Audit 10-08-2025 28-' }).getByRole('button').click();

    await uncheckModuleAndVerifySnapshot(page, 'User Management', `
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

    // await page.getByRole('button', { name: 'User Management' }).getByRole('checkbox').check();
    // await page.getByRole('button', { name: 'Submit' }).click();
    // await expect(page.getByText('Permissions Updated')).toBeVisible();
    await checkModuleCheckbox(page, 'User Management');
    await submitPermissionChanges(page);


  })
  test('UM_TC_22: Verify parent module toggle turned off automaticaly visibility when sub parent toggle is is disabled', async ({ page }) => {
    await navigateToRolesPage(page);
    await clickEditRoleButtonByIndex(page);

    await uncheckModuleCheckbox(page, 'System Users');
    await uncheckModuleCheckbox(page, 'Roles And Managements');
    await uncheckModuleCheckbox(page, 'Org Roles And Managements');

    //save
    await submitPermissionChanges(page);

  })
  test('UM_TC_23: Verify parent toggle auto-enables if child permission is set to "Yes"', async ({ page }) => {
    await navigateToRolesPage(page);
    await clickEditRoleButtonByIndex(page);
    await clickModuleButton(page, 'User Management');

    // await page.getByRole('button', { name: 'User Management' }).click();
    await verifyAriaSnapshot(page, `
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

    await clickRadioButton(
      page,
      "(//span[contains(@class,'MuiRadio-root')]//input[@type='radio' and @value='yes'])[16]"
    );
    //need to verify checkbox is in checked state
    await verifyAndCheckCheckbox(page, 'System Users');
    await verifyAndCheckCheckbox(page, 'User Management');

    //undoing changes and save
    await submitPermissionChanges(page);

  })

  test('UM_TC_25: Verify drawer collapses when global parent toggle is turned off', async ({ page }) => {
    await navigateToRolesPage(page);
    await clickEditRoleButtonByIndex(page);
    await uncheckModuleAndVerifySnapshot(page, 'User Management', `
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
  })

  test('UM_TC_27: Verify Import toggle exists for CPT, Action & Status, Exception modules', async ({ page }) => {
    await navigateToRolesPage(page);
    await clickIfVisible(page, 'Masters');

    //cpt
    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await clickActionAndVerifyOption(page, 'Actions', 'Import');

    //close action
    await closeActionMenu(page);

    //Action & Status
    await clickLinkIfVisible(page, 'provider Action and Status');
    await clickActionAndVerifyOption(page, 'Actions', 'Import');
    await closeActionMenu(page);

    //Exception
    await clickLinkIfVisible(page, 'provider Exception');
    await clickActionAndVerifyOption(page, 'Actions', 'Import');
    await closeActionMenu(page);
  })

  test('UM_TC_28: Enable "Tickets" in Provider Credentials → Verify visibility in UI', async ({ page }) => {
    await navigateToRolesPage(page);
    await clickEditRoleButtonByIndex(page);

    await uncheckCheckboxWithWait(page, 'Provider Credentialing');
    await checkModuleCheckbox(page, 'Provider Credentialing');
    await submitPermissionChanges(page);
    //logout
    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');

    //login as updated role user and check it is reflected
    await navigateToLoginPage(page);
    const email = 'asprcmtesting8@twilightitsolutions.com';
    const password = 'SmartWork@123';
    await loginWithMicrosoftAnotherAccount(page, email, password);
    await selectOrgSubOrgProcess(page, 'Acme Technologies Pvt. Ltd.', 'MedCare Health Services', 'Provider Credentialing');

    await verifyTicketsButtonsPresence(page, [
      'All Tickets',
      'Exceptions',
      'Completed',
      'Source',
      'Import'
    ]);

  })


});