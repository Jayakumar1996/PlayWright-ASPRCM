import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { deleteException, editExceptionButton, fillExceptionForm, verifyExceptionPageHeaders } from 'utils/AgentPortal_utils/Masters_utils/exception_utils';
import { clickAddButtonIfVisible } from 'utils/AgentPortal_utils/UserManagement_utils/org_rolesAndManagements_utils';
import { assertTextVisible, clickIfVisible, doubleClickSaveAndClose, saveAndClose, searchAndVerify, searchAndVerifyNoRecords, searchAndVerifyNoRecordsByCell, verifyErrorMessage, verifyErrorMessagehasTextNthOccurrence, verifySingleOccurrence, verifySuccessMessage } from 'utils/global_utils';
import logger from 'utils/logger';


test.describe('Action and Status Tests', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

  });

  test('EXC_TC_01, 02: Validate adding, editing a new exception by accessing the exception screen through the Masters menu and filling out the required details, including dynamic sections', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    // Add Exception
    await page.waitForTimeout(2000)
    await clickAddButtonIfVisible(page, 'Add New Exception');
    await fillExceptionForm(
      page,
      'Payment Posting',  // Process
      'Test Posting',     // Exception text
      'Yes',              // Document Required
      '25'                // Follow Up days
    );
    await saveAndClose(page);
    await verifySuccessMessage(page, 'Created successfully.');


    // Edit Exception
    await editExceptionButton(page);

    await fillExceptionForm(
      page,
      undefined,          // Skip process
      'Updated Posting',  // Update Exception text only
      undefined,          // Skip Document Required
      '30'                // Update Follow Up days
    );

    await saveAndClose(page);
    await verifySuccessMessage(page, 'Updated successfully.');

  });

  test('EXC_TC_04 - Ensure Exception module UI elements match Figma design requirements', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    await verifyExceptionPageHeaders(page);

  });
  test('EXC_TC_05 - Ensure system shows required field errors when all fields are left blank', async ({ page }) => {

    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    await clickAddButtonIfVisible(page, 'Add New Exception');
    await saveAndClose(page);
    await verifyErrorMessage(page, 'Error');
  });

  test('EXC_TC_06 - Ensure search and filters return correct results', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    await searchAndVerify(page, "Exception", "Medical Emergency Exception");
  });

  test('EXC_TC_07 - Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    await searchAndVerifyNoRecordsByCell(page, 'Exception', ':-');

  });

  test('EXC_TC_08 - Verify Save & Create behavior without mandatory fields', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    await clickAddButtonIfVisible(page, 'Add New Exception');
    await fillExceptionForm(
      page,
      'Account Receivable and Denial',  // Process
      undefined,
      'Yes',              // Document Required
      '25'                // Follow Up days
    );

    await saveAndClose(page);
    // await expect(page.locator('div').filter({ hasText: 'ErrorFailed to create' }).nth(2)).toBeVisible();
    await verifyErrorMessagehasTextNthOccurrence(page, 'ErrorFailed to create', 2);

  });

  test('EXC_TC_03 - Validate deleting a Exception record from the main Exception grid with a confirmation popup and verify the record is removed from the table.', async ({ page }) => {

    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    // Delete Exception

    const rowName = 'Payment Posting Test Posting';
    const confirmMessage = 'Exception Type deleted';

    // Call without custom locator
    await deleteException(page, rowName, { confirmMessage });
  });


  test('EXC_TC_09 - Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Exception');
    await clickAddButtonIfVisible(page, 'Add New Exception');
    await fillExceptionForm(
      page,
      'Payment Posting',  // Process
      'Test Posting',     // Exception text
      'Yes',              // Document Required
      '25'                // Follow Up days
    );
    await doubleClickSaveAndClose(page);
    await verifySingleOccurrence(page,'Test Posting');
    const rowName = 'Payment Posting Test Posting';
    const confirmMessage = 'Exception Type deleted';

    // Call without custom locator
    await deleteException(page, rowName, { confirmMessage });
  });

});