import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { userManagementNavigation, handleLinkByNameToBeVisible, clickAddNewSystemUsersButton, clickSaveButton, expectNameIsRequiredToastVisible, openAddNewSystemUserDrawer, fillNewUserForm, discardNewUserForm, verifyUserAddedToast, handleDuplicateUserError, clickEditButtonForUser, fillDesignationField, deleteUserByName, searchAndVerifyUserInTable, searchAndVerifyUserInTableByObject, searchUserByNameAndExpectNoRecords, verifyDeletedUserReAdd } from 'utils/AgentPortal_utils/UserManagement_utils/systemUsers_Utils';
import { validateAllColumnSorting, verifyPagination } from 'utils/global_utils';
import logger from 'utils/logger';

test.describe('User Management - System User tests', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });
    await userManagementNavigation(page);
  });

  test('UM_TC_01: Verify user login via Microsoft SSO and successful navigation to the User Management from header.', async ({ page }) => {

    await handleLinkByNameToBeVisible(page, 'systemUserIcon System Users');

  })

  test('UM_TC_02: Verify Attempt to Add a System User with Empty Required Fields', async ({ page }) => {

    await handleLinkByNameToBeVisible(page, 'systemUserIcon System Users');

    await clickAddNewSystemUsersButton(page);
    await clickSaveButton(page);
    await expectNameIsRequiredToastVisible(page);

  })

  test('UM_TC_03: Add New System User "Drawer Discards Input and Closes"', async ({ page }) => {


    await openAddNewSystemUserDrawer(page);
    await fillNewUserForm(page, {
      name: 'Testing',
      email: 'testing@twilightitsolutions.com',
      empid: '9898',
      designation: 'Testing'
    });

    await discardNewUserForm(page);

  })

  test('UM_TC_04, 05, 06, 07 : System User - Create, Edit and Delete, Attempt to Add a System User with Duplicate Credentials', async ({ page }) => {

    // Add System User
    await openAddNewSystemUserDrawer(page);
    await fillNewUserForm(page, {
      name: 'Test User',
      email: 'testing@twilightitsolutions.com',
      empid: 'E-21',
      designation: 'Testing'
    });
    await clickSaveButton(page);
    await verifyUserAddedToast(page);

    //Attempt to Add a System User with Duplicate Credentials
    await openAddNewSystemUserDrawer(page);
    await fillNewUserForm(page, {
      name: 'Test User',
      email: 'testing@twilightitsolutions.com',
      empid: 'E-21',
      designation: 'Testing'
    });
    await clickSaveButton(page);
    await handleDuplicateUserError(page);

    // Edit System User
    await clickEditButtonForUser(page, 'E-21 Test User');
    await fillDesignationField(page, 'Testing Supervisor');
    await clickSaveButton(page);

    // Delete System User
    await deleteUserByName(page, 'E-21 Test User');
  });

  test('UM_TC_08: Verify Search for System Users Using Various Search Criteria', async ({ page }) => {
    await searchAndVerifyUserInTable(page, {
      employeeId: 'E-03', // Can change per test
      name: 'Agent',       // Can change per test
      email: 'asprcmtesting5@twilightitsolutions.com', // Dynamic email
      role: 'Agent',
      status: 'Active'
    });

    //Multiple search
    const user = {
      name: 'Manager',
      employeeId: 'E-06',
      email: 'asprcmtesting6@twilightitsolutions.com',
      role: 'QC Manager',
      status: 'Active'
    };

    await searchAndVerifyUserInTableByObject(page, user);

    //Negative search should result no record found
    await searchUserByNameAndExpectNoRecords(page, ';-');


  })
  test('UM_TC_09: Verify Pagination Functionality in System Users Grid', async ({ page }) => {
    await page.waitForTimeout(3000);
    await verifyPagination(page, ['25', '50', '100', '250', '500']);

  })

  test('UM_TC_09: Validate the  sorting functionality for existing system user record entries.', async ({ page }) => {
    await page.waitForTimeout(4000);
    await validateAllColumnSorting(page, 'table.w-full.bg-white.border-collapse', 0);
  })

  test('UM_TC_11: Verify deleted user can be re-added with same email address', async ({ page }) => {
    await verifyDeletedUserReAdd(page)
    // Add System User
    await openAddNewSystemUserDrawer(page);
    await fillNewUserForm(page, {
      name: 'Test User',
      email: 'testing@twilightitsolutions.com',
      empid: 'E-21',
      designation: 'Testing'
    });
    await clickSaveButton(page);
    await verifyUserAddedToast(page);

    // Delete System User
    await deleteUserByName(page, 'E-21 Test User');
  })

})
