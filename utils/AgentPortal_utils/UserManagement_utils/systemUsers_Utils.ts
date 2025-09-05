import { expect, Page } from '@playwright/test';
import logger from 'utils/logger';
export async function userManagementNavigation(page: Page) {
  await page.waitForTimeout(2000);
  const locator = page.getByLabel('User Management');

  if (await locator.isVisible().catch(() => false)) {
    logger.info('User Management menu is visible');
    await locator.click();
  } else {
    logger.error('User Management menu not visible');
    await expect(locator).toBeVisible(); // will throw in test report
  }
}

export async function handleLinkByNameToBeVisible(page: Page, name: string, click = true) {
  await page.waitForTimeout(1000);
  const element = page.getByRole('link', { name });

  await expect(element).toBeVisible({ timeout: 5000 });
  if (click) {
    await element.click();
    logger?.info(`Clicked link: ${name}`);
  } else {
    logger?.info(`Verified link is visible: ${name}`);
  }
}

export async function clickAddNewSystemUsersButton(page) {
  logger.info('Attempting to click "Add New System Users" button');
  try {
    await expect(page.getByRole('button', { name: 'Add New System Users' })).toBeVisible();
    logger.pass('"Add New System Users" button is visible');

    await page.getByRole('button', { name: 'Add New System Users' }).click();
    logger.pass('Clicked "Add New System Users" button successfully');
  } catch (error) {
    logger.error(`Failed to click "Add New System Users" button: ${error}`);
    throw error;
  }
  await page.waitForTimeout(1000);
}

export async function clickSaveButton(page) {
  logger.info('Attempting to click "Save" button');
  try {
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    logger.pass('"Save" button is visible');

    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Clicked "Save" button successfully');
  } catch (error) {
    logger.error(`Failed to click "Save" button: ${error}`);
    throw error;
  }
  await page.waitForTimeout(2000);
}

export async function expectNameIsRequiredToastVisible(page) {
  logger.info('Checking for "Name is required" toast message');
  try {
    await expect(page.locator('[id="_rht_toaster"]').getByText('Name is required')).toBeVisible();
    logger.pass('"Name is required" toast is visible');
  } catch (error) {
    logger.warn('"Name is required" toast is not visible');
    throw error;
  }
}

// userActions.ts

export async function openAddNewSystemUserDrawer(page) {
  logger.info('Opening "Add New System Users" drawer');
  try {
    await page.waitForTimeout(2000);
    await page.getByRole('button', { name: 'Add New System Users' }).click();
    logger.pass('"Add New System Users" drawer opened');
  } catch (error) {
    logger.error(`Failed to open drawer: ${error}`);
    throw error;
  }
}

export async function fillNewUserForm(page, userData) {
  const { name, email, empid, designation } = userData;

  logger.info('Filling out New System User form with the following data:');
  logger.info(`  Name: ${name}`);
  logger.info(`  Email: ${email}`);
  logger.info(`  Mobile: ${empid}`);
  logger.info(`  Designation: ${designation}`);

  try {
    await page.waitForTimeout(2000);

    await page.getByRole('textbox').first().click();
    await page.getByRole('textbox').first().fill(name);

    await page.getByRole('textbox').nth(1).click();
    await page.getByRole('textbox').nth(1).fill(email);

    await page.getByRole('textbox').nth(2).click();
    await page.getByRole('textbox').nth(2).fill(empid);

    await page.getByRole('textbox').nth(3).click();
    await page.getByRole('textbox').nth(3).fill(designation);

    logger.pass('Form filled successfully with user data');
  } catch (error) {
    logger.error(`Failed to fill user form: ${error}`);
    throw error;
  }
}

export async function discardNewUserForm(page) {
  logger.info('Attempting to discard form and close drawer');
  try {
    const discardButton = page.getByRole('button').filter({ hasText: /^$/ });
    await expect(discardButton).toBeVisible();
    await discardButton.click();
    logger.pass('Form discarded and drawer closed');
  } catch (error) {
    logger.error(`Failed to discard form: ${error}`);
    throw error;
  }
}

export async function verifyUserAddedToast(page) {

  logger.info('Verifying user added toast message');

  try {
    await page.waitForTimeout(2000);

    const toastMessage = page.getByText('Success');
    await expect(toastMessage).toBeVisible();

    logger.info('User added successfully');
  } catch (error) {
    logger.info('"Success" toast message not visible');
    logger.error(`Toast verification failed: ${error}`);
    throw error;
  }
}

export async function clickEditButtonForUser(page, userRowName) {
  await page.waitForTimeout(2000);

  try {
    const editButton = page.getByRole('row', { name: userRowName }).getByRole('button').first();

    if (await editButton.isVisible()) {
      await editButton.click();
      logger.pass(`Clicked the Edit button for user row: "${userRowName}"`);
    } else {
      logger.warn(`Edit button not visible for user row: "${userRowName}"`);
    }
  } catch (error) {
    logger.error(`Failed to click Edit button for user "${userRowName}": ${error}`);
    throw error;
  }
}

export async function fillDesignationField(page, designation) {
  logger.info(`Filling designation field with: "${designation}"`);
  try {
    await page.getByRole('textbox').nth(3).fill(designation);
    logger.pass(`Designation field filled with: "${designation}"`);
  } catch (error) {
    logger.error(`Failed to fill designation field: ${error}`);
    throw error;
  }
}

export async function deleteUserByName(page, userName) {
  await page.waitForTimeout(2000);

  try {
    const deleteButton = page.getByRole('row', { name: userName }).getByLabel('Delete undefined');

    if (await deleteButton.isVisible()) {
      logger.info(`Deleting user: "${userName}"`);
      await deleteButton.click();

      const deleteDialog = page.locator('div').filter({ hasText: /^Delete$/ });
      await expect(deleteDialog).toBeVisible();

      await page.getByRole('button', { name: 'Delete' }).click();

      await expect(page.getByText('System User deleted')).toBeVisible();
      logger.pass(`User "${userName}" deleted successfully`);
    } else {
      logger.warn(`Delete button not found for user: "${userName}"`);
    }
  } catch (error) {
    logger.error(`Failed to delete user "${userName}": ${error}`);
    throw error;
  }
}

export async function handleDuplicateUserError(page) {
  logger.info('Attempt to Add a System User with Duplicate Credentials');
  await page.waitForTimeout(2000);

  try {
    const errorToast = page.getByText('A user with this email or employeeId already exists');
    await expect(errorToast).toBeVisible();
    logger.pass('Duplicate user error toast is visible');

    await page.locator('.MuiBackdrop-root').click();
    logger.info('Closed the backdrop after duplicate error toast');
  } catch (error) {
    logger.error(`Duplicate user error toast not found or failed to close backdrop: ${error}`);
    throw error;
  }
}

export async function searchAndVerifyUserInTable(page: Page, user: {
  employeeId: string,
  name: string,
  email: string,
  role: string,
  status: 'Active' | 'Inactive'
}) {
  logger.info(`Starting search for user with email: "${user.email}"`);

  try {
    const emailTextbox = page.getByRole('textbox', { name: 'Email' });

    await expect(emailTextbox).toBeVisible();
    await emailTextbox.click();
    await emailTextbox.fill(user.email);
    logger.pass(`Entered email "${user.email}" in Email textbox`);

    // Assertions on table content (Dynamic)
    logger.info('Verifying table contains expected user data');
    const tbody = page.locator('tbody');
    await expect(tbody).toContainText(user.employeeId);
    await expect(tbody).toContainText(user.name);
    await expect(tbody).toContainText(user.email);
    await expect(tbody).toContainText(user.role);
    await expect(tbody).toContainText(user.status);
    logger.pass('Verified expected user data is present in the table');

    // ARIA Snapshot Verification (Dynamic)
    logger.info('Verifying page structure using ARIA snapshot');
    await expect(page.locator('body')).toMatchAriaSnapshot(`
      - paragraph:
        - text: System Users
        - button "Add New System Users"
      - separator
      - text: 1 Records Found Per Page
      - combobox: /\\d+/
      - button "Previous page" [disabled]
      - spinbutton: "1"
      - text: of 1
      - button "Next page" [disabled]
      - table:
        - rowgroup:
          - row "Employee Id↑ Name↑ Email↑ ${user.email} Role Name↑ Is Active↑ All Action":
            - cell "Employee Id↑":
              - textbox "Employee Id"
            - cell "Name↑":
              - textbox "Name"
            - cell "Email↑ ${user.email}":
              - textbox "Email": ${user.email}
            - cell "Role Name↑":
              - textbox "Role Name"
            - cell "Is Active↑ All":
              - combobox:
                - option "All" [selected]
                - option "Active"
                - option "Inactive"
            - cell "Action":
              - paragraph: Action
        - rowgroup:
          - row /${user.employeeId} ${user.name} ${user.email.replace(/\./g, '\\.')} ${user.role} ${user.status} Delete undefined/:
            - cell /${user.employeeId}/
            - cell "${user.name}"
            - cell "${user.email}"
            - cell "${user.role}"
            - cell "${user.status}"
            - cell "Delete undefined":
              - button
              - button "Delete undefined"
    `);
    logger.pass('ARIA snapshot verified successfully');
  } catch (error) {
    logger.error(`Failed during user search and verification: ${error}`);
    throw error;
  }
  await page.reload();
}

export async function searchAndVerifyUserInTableByObject(page, user) {
  logger.info(`Searching and verifying user in table: ${JSON.stringify(user)}`);

  try {
    // Fill Name
    const nameTextbox = page.getByRole('textbox', { name: 'Name', exact: true });
    await nameTextbox.click();
    await nameTextbox.fill(user.name);
    logger.pass(`Entered Name: ${user.name}`);

    // Fill Employee Id
    const empIdTextbox = page.getByRole('textbox', { name: 'Employee Id' });
    await empIdTextbox.click();
    await empIdTextbox.fill(user.employeeId);
    logger.pass(`Entered Employee Id: ${user.employeeId}`);

    // Verify table contents
    const tbody = page.locator('tbody');
    logger.info('Verifying user data in table...');
    await expect(tbody).toContainText(user.employeeId);
    await expect(tbody).toContainText(user.name);
    await expect(tbody).toContainText(user.email);
    await expect(tbody).toContainText(user.role);
    await expect(tbody).toContainText(user.status);
    logger.pass('Verified expected user data is present in the table');
  } catch (error) {
    logger.error(`Failed to search and verify user: ${error}`);
    throw error;
  }
}

export async function searchInvalidUserAndVerifyNoRecords(page) {
  logger.info('Searching with invalid name input to verify no records found');

  try {
    const nameTextbox = page.getByRole('textbox', { name: 'Name', exact: true });
    await nameTextbox.click();
    await nameTextbox.fill(';-');
    logger.pass('Entered invalid name input: ";-"');

    await expect(page.locator('td')).toContainText('NO RECORDS FOUND');
    logger.pass('Verified "NO RECORDS FOUND" message is displayed in the table');
  } catch (error) {
    logger.error(`Failed to verify no records found for invalid input: ${error}`);
    throw error;
  }
}

export async function searchUserByNameAndExpectNoRecords(
  page,
  invalidName,
  expectedMessage = 'NO RECORDS FOUND'
) {
  logger.info(`Searching with invalid name: "${invalidName}"`);

  try {
    const nameTextbox = page.getByRole('textbox', { name: 'Name', exact: true });
    await nameTextbox.click();
    await nameTextbox.fill(invalidName);
    logger.pass(`Entered invalid name input: "${invalidName}"`);

    const noRecordsCell = page.getByRole('cell', { name: expectedMessage });
    await expect(noRecordsCell).toBeVisible();
    logger.pass(`Verified message "${expectedMessage}" is displayed in the table`);
  } catch (error) {
    logger.error(`Failed to verify "${expectedMessage}" for input "${invalidName}": ${error}`);
    throw error;
  }
}


export async function verifyDeletedUserReAdd(page) {
  logger.info('Starting test: Verify deleted user can be re-added with same email address');

}

