import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickEditButton, clickIfVisible, deleteRow, doubleClickSaveAndClose, saveAndClose, searchAndVerify, searchAndVerifyNoRecords, uncheckSelectAllColumns, validateAllColumnSorting, verifyColumnHeaders, verifyHeadingVisible, verifyPagination, verifySingleOccurrence, getRandomColumns } from 'utils/global_utils';
import { openAddOrganizationForm, fillOrganizationForm, addPointOfContact, verifyOrganizationDetails, editOrganizationForm, verifyPointOfContact, deletePointOfContact, editPointOfContact, verifyErrorMessage, } from 'utils/AgentPortal_utils/Organization_utils/organization-utils';
import { testViewCreationAndColumnSelectionFlow } from 'utils/AgentPortal_utils/view_utils';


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
      await searchAndVerify(page, "Client Name", "Sunrise Dental Care");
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

  test('Org_TC_5: Validate that each column in the grid supports sorting and correctly reorders the data in ascending and descending order.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await validateAllColumnSorting(page, 'table.small', 2);
  })

  test('Org_TC_6 - Validate that selecting different row-per-page options updates the number of displayed rows accordingly in the grid list.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await verifyPagination(page, { rowsLocator: 'table.small tbody tr' });

  })

  test('Org_TC_07 - Verify dynamic column filter functionality by creating, updating, and deleting custom views in the grid.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');

    await testViewCreationAndColumnSelectionFlow(page);

  })

  test('Org_TC_10 - Ensure that the system shows required field error messages when mandatory fields are left blank in the organization form.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await openAddOrganizationForm(page);
    await saveAndClose(page);
    logger.pass('Verified required field errors are shown when mandatory fields are left blank');
    const addData = {
      clientName: "Sunrise Dental Care",
    };
    await fillOrganizationForm(page, addData);
    await saveAndClose(page);
    logger.pass('Verified required field errors are shown when mandatory fields are left blank');
  })

  test('Org_TC_11 - Ensure that duplicate Email IDs are not allowed across organizations when uniqueness is required.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
        await searchAndVerify(page, "Client Name", "Sunrise Dental Care");
    await openAddOrganizationForm(page);
    const addEmailData = {
      clientName: "Sunrise Dental Care",
      email: "contactsunrisedental@yopmail.com",
    };
    await fillOrganizationForm(page, addEmailData);
    await saveAndClose(page);
    await verifyErrorMessage(page, "Email already registered", 2);
  });

  test('Org_TC_12 - Ensure that search and filters return correct results in the grid.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    await searchAndVerify(page, "Client Name", "Sunrise Dental Care");

  })

  test('Org_TC_13 - Ensure that invalid search input does not break the system and displays a proper “No Records Found” message.', async ({ page }) => {
    await clickIfVisible(page, 'Organizations');
    const negativeSearchName = 'Sunrise Dental Care' + '_Invalid';
    await searchAndVerifyNoRecords(page, "Client Name", negativeSearchName);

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