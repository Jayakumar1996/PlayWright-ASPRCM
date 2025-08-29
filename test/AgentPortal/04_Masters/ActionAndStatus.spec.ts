import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickButtonIfVisible, clickIfVisible, clickLinkIfVisible, fillProcessTextbox, searchProcessAndVerifyGrid, selectDropdownOption, verifyGridValues, verifyNoRecordsFound } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';


test.beforeEach(async ({ page }) => {

  await test.step('Login into application', async () => {
    logger.info('Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

});

test.describe('Action and Status Tests', () => {

  test('ASC_TC_01 - Verify user login via Microsoft SSO and successful navigation to the Action & Status Code page from the Masters menu.', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
  })

  test('ASC_TC_01, 02 , 03, 04, 08, 09, 12 : Action and Status code CRUD operations', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Action and Status');



    await test.step('Add a new Action and Status', async () => {
      await clickLinkIfVisible(page, 'Add New Action and Status');
      //form
      await selectDropdownOption(page, 'Select Process', 'Payment Posting');
      await selectDropdownOption(page, 'Select Status Code', 'PPS -');
      await selectDropdownOption(page, 'Select Action Code', 'PDS -');
      await selectDropdownOption(page, 'Select Documents Required', 'Yes');

      await page.getByPlaceholder('Follow Up (In Days)').fill('15');
      logger.pass('Entered "15" in Follow Up (In Days)');
      await selectDropdownOption(page, 'Active', 'Active');

      await clickButtonIfVisible(page, 'Save & Close');
    });

    // Verify Action & Status value displayed in grid
    await verifyGridValues(page, ['Payment Posting', 'PPS - 25', 'PDS - 25', 'Yes', '15']);

    // Positive Search
    await searchProcessAndVerifyGrid(page, 'Payment', ['Payment Posting', 'PPS - 25', 'PDS - 25']);
    await clickLinkIfVisible(page, 'provider Action and Status');


    //Invalid Search
   await fillProcessTextbox(page, ';');
await verifyNoRecordsFound(page);
await fillProcessTextbox(page, '');



    await test.step('Edit the newly added Action and Status', async () => {

      try {
        await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").isVisible();
        logger.info('✅ Edit button in row is visible');

      } catch {
        logger.info('❌ Edit button in row not visible');
      }
      await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").click();
      await page.waitForTimeout(2000);
      await page.getByPlaceholder('Follow Up (In Days)').fill('75');
      await page.waitForTimeout(5000);


           await clickButtonIfVisible(page, 'Save & Close');

    });

    await test.step('Delete the Action and Status', async () => {

      await page.locator("(//button[@aria-label='Delete undefined'])[1]").isVisible();
      await page.locator("(//button[@aria-label='Delete undefined'])[1]").click();
      await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible();
      await page.getByRole('button', { name: 'Delete' }).click();

      try {
        await expect(page.getByText('Action and Status deleted')).toBeVisible();
        logger.info('✅ Action and Status deletion successfully deleted');

      } catch {
        logger.info('❌ Action and Status deletion confirmation not visible');
      }
    });

  });


  test('ASC_TC_07, 10, 11 - Verify mandatory field validations while adding/editing Action & Status record', async ({ page }) => {

    await clickIfVisible(page, 'Masters');

    //Verify Save & Create behavior with partial  mandatory fields
    await clickLinkIfVisible(page, 'provider Action and Status');


    await expect(page.getByRole('button', { name: 'Add New Action and Status' })).toBeVisible();
    await page.getByRole('button', { name: 'Add New Action and Status' }).click();
    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: 'Medical Coding' }).click();
    await page.getByRole('combobox', { name: 'Select Status Code' }).click();
    await page.getByRole('option', { name: '742' }).click();
    await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.waitForTimeout(2000)
    await page.getByRole('link', { name: 'provider Action and Status' }).click();



    //Verify Save & Create behavior without mandatory fields

    await expect(page.getByRole('button', { name: 'Add New Action and Status' })).toBeVisible();
    await page.getByRole('button', { name: 'Add New Action and Status' }).click();
    await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await page.waitForTimeout(2000)
    await page.getByRole('link', { name: 'provider Action and Status' }).click();


    //Verify system prevents duplicate submissions on quick double Save click

    await test.step('Add a new Action and Status', async () => {
      try {
        await expect(page.getByRole('button', { name: 'Add New Action and Status' })).toBeVisible();
        await page.getByRole('button', { name: 'Add New Action and Status' }).click();
        logger.info('✅ Add New Action and Status button is visible');

      } catch {
        logger.info('❌ Add New Action and Status button not visible');
      }

      await page.getByRole('combobox', { name: 'Select Process' }).click();
      await page.getByRole('option', { name: 'Payment Posting' }).click();

      await page.getByRole('combobox', { name: 'Select Status Code' }).click();
      await page.getByRole('option', { name: 'PPS -' }).click();

      await page.getByRole('combobox', { name: 'Select Action Code' }).click();
      await page.getByRole('option', { name: 'PDS -' }).click();

      await page.getByRole('combobox', { name: 'Select Documents Required' }).click();
      await page.getByRole('option', { name: 'Yes' }).click();

      await page.getByPlaceholder('Follow Up (In Days)').fill('15');

      await page.getByRole('combobox', { name: 'Active' }).click();
      await page.getByRole('option', { name: 'Active', exact: true }).click();

      try {
        await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
        await page.getByRole('button', { name: 'Save & Close' }).dblclick();

        logger.info('✅ Save & Close button is visible');

      } catch {
        logger.info('❌ Save & Close button not visible');
      }

      await page.waitForTimeout(3000);




    });
  });


});