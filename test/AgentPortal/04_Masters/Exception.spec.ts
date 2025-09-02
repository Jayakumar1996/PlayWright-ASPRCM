import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from 'utils/logger';
<<<<<<< HEAD
 
test('Exception', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });
 
  // Navigate to Masters → Exception
  await page.waitForTimeout(2000)
  if (await page.getByLabel('Masters').getByText('Masters').isVisible()) {
    logger.info('✅ Masters menu is visible');
=======


test.describe('Action and Status Tests', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

  });



  test('EXC_TC_01, 02: Exception', async ({ page }) => {
    await test.step('Login and navigate to organizations', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

    // Navigate to Masters → Exception
    await page.waitForTimeout(2000)
    if (await page.getByLabel('Masters').getByText('Masters').isVisible()) {
      logger.info('✅ Masters menu is visible');
      await page.getByLabel('Masters').click();
    } else {
      logger.info('❌ Masters menu not found');
    }
    await page.waitForTimeout(2000)
    if (await page.getByRole('link', { name: 'provider Exception' }).isVisible()) {
      logger.info('✅ Exception link is visible');
      await page.getByRole('link', { name: 'provider Exception' }).click();
    } else {
      logger.info('❌ Exception link not found');
    }

    // Add Exception
    await page.waitForTimeout(2000)
    if (await page.getByRole('button', { name: 'Add New Exception' }).isVisible()) {
      logger.info('➕ Adding new Exception...');
      await page.getByRole('button', { name: 'Add New Exception' }).click();

      await page.getByRole('combobox', { name: 'select Select' }).click();
      await page.getByRole('option', { name: 'Payment Posting' }).click();

      await page.getByRole('textbox', { name: 'Exception' }).fill('Test Posting');

      await page.getByRole('combobox', { name: 'Select Document Required' }).click();
      await page.getByRole('option', { name: 'Yes' }).click();

      await page.getByPlaceholder('Follow Up (In Days)').fill('25');

      await page.waitForTimeout(2000)

      if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
        await page.getByRole('button', { name: 'Save & Close' }).click();
        await expect(page.getByText('Created successfully.')).toBeVisible();
        logger.info('✅ Exception created successfully');
      }
    } else {
      logger.info('❌ Add New Exception button not found');
    }

    // Edit Exception

    logger.info('✏️ Trying to edit Exception...');
    await page.waitForTimeout(2000)
    if (
      await page
        .getByRole('row', { name: 'Payment Posting Test Posting' })
        .getByRole('button')
        .first()
        .isVisible()
    ) {
      await page
        .getByRole('row', { name: 'Payment Posting Test Posting' })
        .getByRole('button')
        .first()
        .click();

      await page.getByPlaceholder('Follow Up (In Days)').fill('45');

      await page.waitForTimeout(2000)

      if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
        await page.getByRole('button', { name: 'Save & Close' }).click();
        await page.waitForTimeout(2000)
        await expect(page.getByText('Updated successfully.')).toBeVisible();
        logger.info('✅ Exception updated successfully');
      }
    } else {
      logger.info('❌ Edit button for Exception row not found');
    }




  });
  test('EXC_TC_04 - Ensure Exception module UI elements match Figma design requirements', async ({ page }) => {

  });
  test('EXC_TC_05 - Ensure system shows required field errors when all fields are left blank', async ({ page }) => {

>>>>>>> 7a15dd0320037bb48a84f926922174bfbe8df584
    await page.getByLabel('Masters').click();
    await page.getByRole('link', { name: 'provider Exception' }).click();
<<<<<<< HEAD
  } else {
    logger.info('❌ Exception link not found');
  }
 
  // Add Exception
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Exception' }).isVisible()) {
    logger.info('➕ Adding new Exception...');
    await page.getByRole('button', { name: 'Add New Exception' }).click();
 
    await page.getByRole('combobox', { name: 'select Select' }).click();
    await page.getByRole('option', { name: 'Payment Posting' }).click();
 
    await page.getByRole('textbox', { name: 'Exception' }).fill('Test Posting');
 
    await page.getByRole('combobox', { name: 'Select Document Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();
 
    await page.getByPlaceholder('Follow Up (In Days)').fill('25');
 
    await page.waitForTimeout(2000)
 
    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      await expect(page.getByText('Created successfully.')).toBeVisible();
      logger.info('✅ Exception created successfully');
    }
  } else {
    logger.info('❌ Add New Exception button not found');
  }
 
  // Edit Exception
 
  logger.info('✏️ Trying to edit Exception...');
  await page.waitForTimeout(2000)
  if (
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByRole('button')
      .first()
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByRole('button')
      .first()
      .click();
 
    await page.getByPlaceholder('Follow Up (In Days)').fill('45');
 
    await page.waitForTimeout(2000)
 
    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      await page.waitForTimeout(2000)
      await expect(page.getByText('Updated successfully.')).toBeVisible();
      logger.info('✅ Exception updated successfully');
    }
  } else {
    logger.info('❌ Edit button for Exception row not found');
  }
 
  // Delete Exception
  /*
  await page.waitForTimeout(2000)
  logger.info('🗑️ Trying to delete Exception...');
  if (
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByLabel('Delete undefined')
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByLabel('Delete undefined')
      .click();
    await page.waitForTimeout(2000)
 
    if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
      await page.getByRole('button', { name: 'Delete' }).click();
      await expect(page.getByText('Exception Type deleted')).toBeVisible();
      await page.waitForTimeout(2000)
      logger.info('✅ Exception deleted successfully');
    }
  } else {
    logger.info('❌ Delete button for Exception row not found');
  }
    */
  test('EXC_TC_05 - Ensure system shows required field errors when all fields are left blank', async ({ page }) => {
 
    await page.getByLabel('Masters').click();
    await page.getByRole('link', { name: 'provider Exception' }).click();
    await page.getByRole('button', { name: 'Add New Exception' }).click();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.locator('div').filter({ hasText: 'ErrorInvalid Process ID' }).nth(2).click();
    await page.getByText('Invalid Process ID format:').click();
 
  });
 
  test('EXC_TC_06 - Ensure search and filters return correct results', async ({ page }) => {
 
    await page.getByRole('textbox', { name: 'Exception' }).click();
    await page.getByRole('textbox', { name: 'Exception' }).fill('Medical Emergency Exception');
    await expect(page.getByText('Medical Emergency Exception')).toBeVisible();
  });
 
  test('EXC_TC_07 - Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Process' }).click();
    await page.getByRole('textbox', { name: 'Process' }).fill('Stanley Health Care');
    await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
  });
 
  test('EXC_TC_08 - Verify Save & Create behavior without mandatory fields', async ({ page }) => {
    await page.getByRole('link', { name: 'provider Exception' }).click();
    await page.getByRole('button', { name: 'Add New Exception' }).click();
    await page.getByRole('combobox', { name: 'select Select' }).click();
    await page.getByRole('option', { name: 'Account Receivable and Denial' }).click();
    await page.getByRole('combobox', { name: 'Select Document Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();
    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Inactive' }).click();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.locator('div').filter({ hasText: 'ErrorFailed to create' }).nth(2).click();
    await expect(page.locator('div').filter({ hasText: 'ErrorFailed to create' }).nth(2)).toBeVisible();
  });
 
 
  test('EXC_TC_09 - Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
  await page.getByRole('link', { name: 'provider Exception' }).click();
  await page.getByRole('button', { name: 'Add New Exception' }).click();
  await page.getByRole('combobox', { name: 'select Select' }).click();
  await page.getByRole('option', { name: 'Medical Coding' }).click();
  await page.getByRole('textbox', { name: 'Exception' }).click();
  await page.getByRole('textbox', { name: 'Exception' }).fill('Test');
  await page.getByRole('combobox', { name: 'Select Document Required' }).click();
  await page.getByRole('option', { name: 'Yes' }).click();
  await page.getByPlaceholder('Follow Up (In Days)').fill('5');
  await page.getByRole('combobox', { name: 'Active' }).click();
  await page.getByRole('option', { name: 'Active', exact: true }).click();
  await page.getByRole('button', { name: 'Save & Close' }).dblclick();
  });
 
 
=======
    await page.getByRole('button', { name: 'Add New Exception' }).click();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.locator('div').filter({ hasText: 'ErrorInvalid Process ID' }).nth(2).click();
    await page.getByText('Invalid Process ID format:').click();

  });

  test('EXC_TC_06 - Ensure search and filters return correct results', async ({ page }) => {

    await page.getByRole('textbox', { name: 'Exception' }).click();
    await page.getByRole('textbox', { name: 'Exception' }).fill('Medical Emergency Exception');
    await expect(page.getByText('Medical Emergency Exception')).toBeVisible();
  });

  test('EXC_TC_07 - Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await page.getByRole('textbox', { name: 'Process' }).click();
    await page.getByRole('textbox', { name: 'Process' }).fill('Stanley Health Care');
    await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
  });

  test('EXC_TC_08 - Verify Save & Create behavior without mandatory fields', async ({ page }) => {
    await page.getByRole('link', { name: 'provider Exception' }).click();
    await page.getByRole('button', { name: 'Add New Exception' }).click();
    await page.getByRole('combobox', { name: 'select Select' }).click();
    await page.getByRole('option', { name: 'Account Receivable and Denial' }).click();
    await page.getByRole('combobox', { name: 'Select Document Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();
    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Inactive' }).click();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.locator('div').filter({ hasText: 'ErrorFailed to create' }).nth(2).click();
    await expect(page.locator('div').filter({ hasText: 'ErrorFailed to create' }).nth(2)).toBeVisible();
  });


  test('EXC_TC_09 - Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
    await page.getByRole('link', { name: 'provider Exception' }).click();
    await page.getByRole('button', { name: 'Add New Exception' }).click();
    await page.getByRole('combobox', { name: 'select Select' }).click();
    await page.getByRole('option', { name: 'Medical Coding' }).click();
    await page.getByRole('textbox', { name: 'Exception' }).click();
    await page.getByRole('textbox', { name: 'Exception' }).fill('Test');
    await page.getByRole('combobox', { name: 'Select Document Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();
    await page.getByPlaceholder('Follow Up (In Days)').fill('5');
    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('button', { name: 'Save & Close' }).dblclick();
  });


  test('EXC_TC_03 - Validate deleting a Exception record from the main Exception grid with a confirmation popup and verify the record is removed from the table.', async ({ page }) => {
    // Delete Exception

    await page.waitForTimeout(2000)
    logger.info('🗑️ Trying to delete Exception...');
    if (
      await page
        .getByRole('row', { name: 'Payment Posting Test Posting' })
        .getByLabel('Delete undefined')
        .isVisible()
    ) {
      await page
        .getByRole('row', { name: 'Payment Posting Test Posting' })
        .getByLabel('Delete undefined')
        .click();
      await page.waitForTimeout(2000)

      if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
        await page.getByRole('button', { name: 'Delete' }).click();
        await expect(page.getByText('Exception Type deleted')).toBeVisible();
        await page.waitForTimeout(2000)
        logger.info('✅ Exception deleted successfully');
      }
    } else {
      logger.info('❌ Delete button for Exception row not found');
    }
  });


>>>>>>> 7a15dd0320037bb48a84f926922174bfbe8df584
});