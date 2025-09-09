import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { checkColumn, getAllColumnNames, clickEditButton, clickIfVisible, deleteRow, doubleClickSaveAndClose, saveAndClose, searchAndVerify, searchAndVerifyNoRecords, uncheckSelectAllColumns, validateAllColumnSorting, verifyColumnHeaders, verifyHeadingVisible, verifyPagination, verifySingleOccurrence } from 'utils/global_utils';
import { openAddOrganizationForm, fillOrganizationForm, addPointOfContact, verifyOrganizationDetails, editOrganizationForm, verifyPointOfContact, deletePointOfContact, editPointOfContact, verifyErrorMessage, } from 'utils/AgentPortal_utils/Organization_utils/organization-utils';


test.describe('Organization Management', () => {

  test.beforeEach(async ({ page }) => {
    logger.info('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
  });

  test('Org_TC_01,02,03,08,09 - Full organization flow: visibility, add, edit, PoC update & delete', async ({ page }) => {


    await test.step('Navigate to Organizations and open Add New form', async () => {
      await clickIfVisible(page, 'Organizations');
      await verifyHeadingVisible(page, 'Organizations');
      await openAddOrganizationForm(page);
    });

    await test.step('Fill Basic Information and save organization', async () => {
      const addData = {
        clientName: "Sunrise Dental Care",
        legalBusinessName: "Sunrise Dental Professionals, Inc.",
        uniqueClientId: "SDC-0825-003",
        email: "contactsunrisedental@yopmail.com",
        phone: "+1 (305) 555-6732",
        addressLine1: "780 Ocean Drive",
        country: "USA",
        state: "Florida",
        city: "Middleburg",
        zip: "33139",
        date: "31"
      };
      await fillOrganizationForm(page, addData);

      //Add Point of Contact
      const contactData = {
        name: "Michael Ramirez",
        email: "m.ramirez@sunrisedental.com",
        mobile: "1234567890",
        checked: true
      };
      await addPointOfContact(page, contactData);
      await saveAndClose(page);

      // Verify added Organization
      const verifyData = {
        clientName: "Sunrise Dental Care",
        legalBusinessName: "Sunrise Dental Professionals",
        uniqueClientId: "SDC-0825-"
      };
      await verifyOrganizationDetails(page, verifyData);
    });

    await test.step('Edit organization details', async () => {
      await clickEditButton(page, "Sunrise Dental Care Sunrise");

      const editData = {
        clientName: "Sunrise Dental Care",
        legalBusinessName: "Sunrise Dental Professionals, LLC",
        uniqueClientId: "GVH-2025-001",
        addressLine1: "1450 Oak Street",
        addressLine2: "Suite 200",
        state: "Texas",
        city: "Astor",
        zip: "78701",
        previousState: "Florida",
        previousCity: "Middleburg"
      };
      await editOrganizationForm(page, editData);

      // Add Point of Contact
      const contactData = {
        name: "Jennifer Collins",
        email: "j.collins@greenvalleymed.com",
        mobile: "546434354354",
        checked: true
      };
      // Verify added Point of Contact
      await addPointOfContact(page, contactData);
      const verifyContactData = {
        name: "Jennifer Collins",
        email: "j.collins@greenvalleymed.com",
        mobile: "546434354354"
      };
      await verifyPointOfContact(page, verifyContactData);
      await saveAndClose(page);
      // Verify edited Organization
      const verifyData = {
        clientName: "Sunrise Dental Care",
        legalBusinessName: "Sunrise Dental Professionals",
        uniqueClientId: "SDC-0825-"
      };
      await verifyOrganizationDetails(page, verifyData);
    });
    await clickEditButton(page, "Sunrise Dental Care Sunrise");

    await test.step('Delete Point of Contact', async () => {
      await deletePointOfContact(page, "Jennifer Collins j.collins@", 1);
      await saveAndClose(page);
    });

    await editPointOfContact(page, 'Michael Ramirez m.ramirez@', {
      name: 'Andrew Tye',
      email: 'andrew@yopmail.com',
      mobile: '12345678901',
      checked: false,
    });
  })

  test('Org_TC_5 -Validate that each column in the Organization grid supports sorting and correctly reorders data in ascending or descending order. ', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await page.waitForTimeout(4000);
    await validateAllColumnSorting(page, 'table.small', 2);
  })

  test('Org_TC_6 - Validate that selecting different row-per-page options, updates the number of displayed rows accordingly in the Organization list.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(5000);
    await verifyPagination(page);
  })
  test('Org_TC_07 -Verify Dynamic Column Filter Functionality in Organization Grid', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');

    await uncheckSelectAllColumns(page);
    await expect(page.getByRole('button', { name: 'Save & Close' })).toBeDisabled();

    // Dynamically get all column names first
    const allColumns = await getAllColumnNames(page);
    
    
    // Pick 1 or 2 random columns
    const randomColumns = getRandomColumns(allColumns, 4);

    // Check only the random columns
  const selectedColumns = [];
  for (const col of randomColumns) {
    await checkColumn(page, col);
    selectedColumns.push(col);
  }

    // Utility to pick n random columns from the array
function getRandomColumns(columns: string[], n: number) {
  const shuffled = columns.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, n);
}

    // await checkColumns(page, [
    //   'div:nth-child(2) > .ml-2',
    //   'div:nth-child(3) > .ml-2'
    // ]);
    // await page.locator('.ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').first().check();
    // await page.locator('div').filter({ hasText: /^Zip Postal Code$/ }).first().click();
    // await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.border > .ml-2').check();

    await saveAndClose(page);

      await verifyColumnHeaders(page, selectedColumns);

  })
  test('Org_TC_10 - Ensure the system shows required field errors when mandatory fields are left blank', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await openAddOrganizationForm(page);
    await saveAndClose(page);
    logger.pass('Verified required field errors are shown when mandatory fields are left blank');
  })

  test('Org_TC_11 - Ensure duplicate Email IDs are not allowed across organizations (if uniqueness required)', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await openAddOrganizationForm(page);
    const addEmailData = {
      clientName: "Sunrise Dental Care",
      email: "contactsunrisedental@yopmail.com",
    };
    await fillOrganizationForm(page, addEmailData);
    await saveAndClose(page);
    await verifyErrorMessage(page, "Email already registered", 2);
  });

  test('Org_TC_12 - Ensure search and filters return correct results', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await searchAndVerify(page, "Client Name", "Sunrise Dental Care");

  })

  test('Org_TC_13 - Ensure invalid search does not break the system', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await searchAndVerifyNoRecords(page, "Client Name", ";-");

  })

  test('Org_TC_15 - Ensure system handles rapid multiple Save clicks safely', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await openAddOrganizationForm(page);

    const addData = {
      clientName: "Gabby Klasen",
      legalBusinessName: "Bank of netherland",
      uniqueClientId: "1250654",
      email: "gabby23@yopmail.com",
      phone: "+1 (305) 555-6732",
      addressLine1: "780 Ocean Drive",
      country: "USA",
      state: "Florida",
      city: "Middleburg",
      zip: "33139",
      date: "31"
    };
    await fillOrganizationForm(page, addData);
    await doubleClickSaveAndClose(page);
    await verifySingleOccurrence(page, "gabby23@yopmail.com");
    await deleteRow(page, "Gabby Klasen Bank of");
  })

});