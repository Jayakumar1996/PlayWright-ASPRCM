import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { clickIfVisible, clickPrintButton, downloadFile, exportData, navigateToImportExport, verifySuccessMessage } from 'utils/global_utils';
import logger from 'utils/logger';

test.describe('Export', () => {

  test('TC_EXPORT_001: Verify user can export data as CSV and download from File Transfer successfully.', async ({ page }) => {

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
    });

    await clickIfVisible(page, 'Masters');
    await exportData(page, 'Export as CSV');    // For CSV export
    await verifySuccessMessage(page, 'Export initiated successfully.');
    await navigateToImportExport(page);
    await downloadFile(page);

  });

  test('TC_EXPORT_002,004: Verify user can export data as Excel and download from File Transfer successfully.', async ({ page }) => {
    logger.info("🔹 Test 02: Export as Excel started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
    });

    await clickIfVisible(page, 'Masters');
    await exportData(page, 'Export as Excel');    // For Excel export
    await verifySuccessMessage(page, 'Export initiated successfully.');
    await navigateToImportExport(page);
    await downloadFile(page);



  });

  test('TC_EXPORT_003:Verify print option opens a print preview window displaying grid data in print format.', async ({ page }) => {
    logger.info("🔹 Test 03: Print option started");

    await test.step('Login', async () => {
      await loginWithMicrosoftAccount(page);
    });

    await clickIfVisible(page, 'Masters');
    await exportData(page, 'Print');    // For Print export
    await verifySuccessMessage(page, 'Export initiated successfully.');
    await navigateToImportExport(page);


    const printPopup = await clickPrintButton(page);
    if (printPopup) {
      // You can add further checks on the popup window if needed
      await printPopup.close();
    }
  });

});
