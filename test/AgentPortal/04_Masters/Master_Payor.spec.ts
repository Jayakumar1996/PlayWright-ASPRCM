import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { clickButtonByRole, clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { addNewPayer1, createAndEditPayer, deletePayer, deletePayer1, fillPayorName, fillPayorType, updateContactNumber } from 'utils/AgentPortal_utils/Masters_utils/masterPayor_utils';
import { clickIfVisible, saveAndClose } from 'utils/global_utils';
import logger from 'utils/logger';

test.describe('Action and Status Tests', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

  });

  test('MP_TC_05, 08 - Verify mandatory field validations while adding/editing payor, Verify Save & Create behavior without mandatory fields', async ({ page }) => {

    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');
    await clickButtonByRole(page, 'Add New Payer');
    await saveAndClose(page);
  })

  test('MP_TC_01, 02: Validate adding, editing a new Payer by accessing the Payer screen through the Masters menu and filling out the required details, including dynamic sections like Contacts or Addresses.', async ({ page }) => {

    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');
    await clickButtonByRole(page, 'Add New Payer');

    const testData = {
      payorName: 'Blue Cross Blue Shield',
      payorType: 'Government',
      claimMethod: 'EDI A',

      locationName: 'Blue Cross Blue Shield',
      locationState: 'Alaska',
      website: 'www.bcbsil.com',
      phone: '1-800-654-9876',
      process: 'Provider Credentialing',
      email: 'claims@bcbsil.com',

      appealType: 'Prior Authorization',
      appealWindow: '45 days',
      appealState: 'Alaska',

      credentialingType: 'Orthopedics',
      credentialingState: 'Alaska',
      credentialingUrl: 'www.humana.com/credentialing',

      formType: 'Medical Necessity Form',
      formVersion: '2.0',
      formFile: './Upload/ASPRCM.pdf',
      formVersionHistory: '2.4',
      formSpecialty: 'Cardiology',
      formState: 'Texas',

      updatedLocationState: 'Texas',
      updatedWebsite: 'www.bcbsil1.com',
      updatedAppealWindow: '30 days',
      updatedAppealState: 'Texas'
    };

    await createAndEditPayer(page, testData);
  });

  test('MP_TC_06 - Verify positive search and filter functionality', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');
    const testData = {
      payorName: 'Blue Cross Blue Shield'
    };

    await fillPayorName(page, testData.payorName);
  });

  test('MP_TC_07 - Verify negative search scenario with invalid/special characters', async ({ page }) => {
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');
    const testData = {
      payorType: 'Stanley Health Care 145#$%%'
    };

    await fillPayorType(page, testData.payorType);
  });

  test('MP_TC_03 - Validate deleting a Payer record from the main Payer grid with a confirmation popup and verify the record is removed from the table.', async ({ page }) => {
    // -------------------- Delete --------------------
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');

    const testData = {
      payerName: 'Blue Cross Blue Shield'
    };

    await deletePayer(page, testData.payerName);

  });

  test('MP_TC_09 - Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
    // -------------------- Add New Payor --------------------
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');
    await page.waitForTimeout(2000)

    const testData = {
      name: 'Blue Cross Blue Shield',
      type: 'Government',
      claimSubmission: 'EDI A',
      location: {
        name: 'Blue Cross Blue Shield',
        state: 'Alaska',
        website: 'www.bcbsil.com',
        phone: '1-800-654-9876',
        process: 'Provider Credentialing',
        email: 'claims@bcbsil.com'
      },
      appeal: {
        type: 'Prior Authorization',
        timeline: '45 days',
        state: 'Alaska'
      },
      credentialing: {
        specialty: 'Orthopedics',
        state: 'Alaska',
        url: 'www.humana.com/credentialing'
      },
      manualForms: {
        type: 'Medical Necessity Form',
        version: '2.0',
        filePath: './Upload/ASPRCM.pdf',
        versionHistory: '2.4',
        specialty: 'Cardiology',
        state: 'Texas'
      }
    };

    await addNewPayer1(page, testData);
  });


  test('MP_TC_04 - Verify Edit Contact in Payer Subsection', async ({ page }) => {

    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');
    await page.waitForTimeout(2000)

    const updateData = {
      payerName: 'Blue Cross Blue Shield',
      state: 'Alaska',
      newContact: '1-7896-874-45'
    };

    await updateContactNumber(page, updateData);


  })

  test('MP_TC_10, Verify Delete the payor', async ({ page }) => {
    // -------------------- Delete --------------------
    await clickIfVisible(page, 'Masters');
    await clickLinkIfVisible(page, 'provider Payor');

    const payerData = {
      payerName: 'Blue Cross Blue Shield'
    };

    await deletePayer1(page, payerData);

  })

});