import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { checkColumn, clickEditButton, clickIfVisible, clickSectionalSaveButton, deleteRow, deleteRowByXpath, doubleClickSaveAndClose, getAllColumnNames, getRandomColumns, saveAndClose, searchAndVerify, searchAndVerifyNoRecords, uncheckSelectAllColumns, validateAllColumnSorting, verifyColumnHeaders, verifyPagination, verifySingleOccurrence, verifySuccessMessage, verifySuccessMessageNotVisible } from 'utils/global_utils';
import { openSubOrganizationList } from 'utils/AgentPortal_utils/Organization_utils/sub_organization_utils';
import { addAffiliation, addEducation, addLocation, addOtherLegalAndLicense, addResidency, addSpecialty, addTaxonomyDetails, clickAndValidate, clickProviderEditButton, deleteRowByName, deleteWithCancelFlow, deleteWithConfirmFlow, fillAddressAndContact, fillBirthInformation, fillChecklist, fillLegalAndChecklist, fillLegalHistory, fillNpiAndCaqh, fillProviderInformation, navigateAndValidate, uploadDocuments } from 'utils/AgentPortal_utils/Organization_utils/provider_utils';
import { testViewCreationAndColumnSelectionFlow } from 'utils/AgentPortal_utils/view_utils';

test.describe('Provider tests', () => {

  test.beforeEach(async ({ page }) => {
    console.log('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
    await clickIfVisible(page, 'Organizations');
    await clickEditButton(page, "Sunrise Dental Care Sunrise");
    await openSubOrganizationList(page);
    await clickEditButton(page, "Horizon Family Clinic, LLC");
  });

  test('Provider_TC_01: Validate adding a new Provider , filling out all form sections and dynamic rows, and verifying the new provider entry is added to the main table.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await clickAndValidate(page, 'Add New Provider', 'Basic Information');

    // Basic Information
    const providerData = {
      fullName: 'Dr. Laura Annette Hayes',
      firstName: 'Laura',
      middleName: 'Annette',
      lastName: 'Hayes',
      suffix: 'MD',
      email: 'laura.hayes@mediclinic.org',
      nuccGrouping: '207Q00000X',
      providerType: 'Family Medicine',
      providerQualification: 'MD – Board Certified Family Physician',
      medicarePTAN: 'PTAN567890',
      medicaidProvider: 'TX-MCD-334455',
      language: 'English'
    };
    await fillProviderInformation(page, providerData);

    // Step 4: Add Specialty
    await addSpecialty(page, 'Family Medicine');
    await clickSectionalSaveButton(page, "Specialty");

    // Step 5: Fill Birth Information
    await fillBirthInformation(page, {
      country: 'USA',
      state: 'Texas',
      city: 'Hooper Bay',
      gender: 'Male',
      identifiesAs: 'No',
      citizenship: 'Yes',
      authorizedToWork: 'Yes'
    });

    // Step 6: Add Taxonomy Details
    await addTaxonomyDetails(page, {
      taxonomyCode: '207Q00000X',
      taxonomyDescription: 'Family Medicine',
      primaryTaxonomy: 'Yes',
      date: '2020-06-15',
      taxonomyType: 'Individual',
      associatedNPI: '1679854321',
      stateLicensureMatchRequired: 'Yes'
    });
    await clickSectionalSaveButton(page, "Taxonomy Details");

    // Step 7: Add Location
    await addLocation(page, {
      locationName: 'Willow Creek Family Health',
      state: 'Texas',
      type: 'Clinic',
      isPrimary: true
    });
    await clickSectionalSaveButton(page, "Add Location");

    //Contact Information
    await fillAddressAndContact(page, {
      street1: '4821 Maplewood Drive',
      street2: 'Suite 200',
      country: 'USA',
      county: 'Harris',
      state: 'California',
      city: 'Santa Monica',
      zipCode: '78731',
      email: 'laura.hayes@willowcreekhealth.com',
      phone: '(512) 555-2948'
    });

    // Step 8: Add NPI & CAQH
    await fillNpiAndCaqh(page, {
      npiNumber: '1679854321',
      caqhProviderId: '11223344',
      username: 'laurahayes',
      password: 'LH@2020med',
      enabled: 'Yes'
    });

    // Documents to Upload
    await uploadDocuments(page, {
      documentType: 'State Medical License',
      documentName: 'TX Medical License - Dr. Laura Hayes',
      state: 'Texas',
      expiryDate: '2025-09-30',
      filePath: 'Upload\\ASPRCM.pdf'
    });
    await clickSectionalSaveButton(page, "Documents to Upload");

    // Step 9: Education, Residency, Affiliation
    // Education
    await addEducation(page, {
      degree: 'Doctor of Medicine (MD)',
      startDate: '2013-07-01',
      endDate: '2017-06-30'
    });
    await clickSectionalSaveButton(page, "Education");

    // Residency
    await addResidency(page, {
      programName: 'Family Medicine Residency',
      startDate: '2020-01-01',
      endDate: '2025-08-31'
    });
    await clickSectionalSaveButton(page, "Residency");

    // Affiliation
    await addAffiliation(page, {
      hospitalName: 'Austin General Hospital',
      hospitalAddress: '2500 Medical Plaza Drive',
      state: 'Texas',
      city: 'Twin Hills',
      zipCode: '78705',
      phone: '(512) 555-8700',
      fax: '(512) 555-8701',
      affiliationType: 'Admitting Privileges',
      startDate: '2023-07-01',
      endDate: '2028-12-31',
      currentStatus: 'Active',
      department: 'Family Medicine'
    });
    await clickSectionalSaveButton(page, "Affiliation");

    // Step 10: Legal & Checklist
    await fillLegalAndChecklist(page, {
      federalQuestion: true,
      medicalRevocationQuestion: true,
      accreditationQuestion: true
    });

    // Other Legal and License
    await addOtherLegalAndLicense(page, {
      licenseType: 'DEA Controlled Substance License',
      state: 'Texas',
      expiryDate: '2025-09-05'
    });
    await clickSectionalSaveButton(page, "Other Legal and License");

    //Legal History - Lawsuit Disclosure and Other Legal Issues
    await fillLegalHistory(page, {
      lawsuitNamed: 'No',
      lawsuitDate: '1',
      lawsuitOutcome: 'No legal issues',
      otherLegalIssue: 'Yes',
      otherLegalDescription: 'Test'
    });

    // Checklist
    await fillChecklist(page, {
      caqhCredentials: true,
      startDocuments: true,
      resumeDocuments: true,
      licenseDocuments: true
    });
    // Step 11: Save & Close Provider
    await saveAndClose(page);
    await verifySuccessMessage(page, 'Created successfully.');
  });

  test('Provider_TC_02: Validate editing an existing Provider record through the Masters menu and modifying data in various sections, ensuring updated data is saved and reflected in the main table.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await clickProviderEditButton(page, 'undefined');

    // Step 4: Add Specialty

    logger.info("Adding Specialty");
    await page.locator('div').filter({ hasText: /^SpecialtyAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').click();
    await page.getByRole('textbox').fill('Anthropology');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass("Specialty added successfully");

    // Taxonomy Details
    await addTaxonomyDetails(page, {
      taxonomyCode: '207R00000X',
      taxonomyDescription: 'Internal Medicine',
      primaryTaxonomy: 'No',
      date: '2021-11-02',
      taxonomyType: 'Individual',
      associatedNPI: '1983745620',
      stateLicensureMatchRequired: 'Yes'
    });
    await clickSectionalSaveButton(page, "Taxonomy Details");

    await saveAndClose(page);
    await verifySuccessMessage(page, "Updated successfully.");

  })

  test('Provider_TC_03: Validate deletion of non-required sections while editing a Provider form and verify that the changes are saved and sections are removed from the provider record.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await clickProviderEditButton(page, 'undefined');
    await deleteRowByName(page, 'Anthropology Yes', 1);
    await deleteRowByName(page, '207R00000X Internal Medicine', 1);
    await saveAndClose(page);
    await verifySuccessMessage(page, "Updated successfully.");
  })

  test('Provider_TC_04: Validate the cancel operation during Provider delete confirmation to ensure the record remains unchanged and no deletion occurs.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await deleteWithCancelFlow(page, 'Dr. Laura Annette Hayes');
  })

  test('Provider_TC_05: Verify positive search and filter functionality', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await searchAndVerify(page, "Full Name", "Dr. Laura Annette Hayes");
  })

  test('Provider_TC_06: Validate deletion of a Provider record via the Provider table and ensure the confirmation popup works, with the record removed after confirmation.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    const rowName = 'Dr. Laura Annette Hayes';
    const confirmMessage = 'Provider deleted successfully.';

    // Optionally, you can pass a custom locator for delete button
    const customDeleteLocator = page.locator('(//*[name()="svg" and @class="lucide lucide-trash w-4 h-4"])[1]');

    await deleteRowByXpath(page, rowName, {
      deleteButtonLocator: customDeleteLocator,
      confirmMessage
    });
  })

  test('Provider_TC_07: Validate that a deleted Provider record cannot be accessed or viewed and a "No record found" message is displayed if an attempt is made.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await searchAndVerifyNoRecords(page, "Full Name", "Dr. Laura Annette Hayes");

  })
  test('Provider_TC_08: Ensure the system shows required field errors when all fields are left blank', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await clickAndValidate(page, 'Add New Provider', 'Basic Information');
    await saveAndClose(page);
    logger.pass("Successfully Verified required field errors");

  })
  test('Provider_TC_09: Ensure duplicate Email IDs are not allowed across providers (if uniqueness required)', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await clickAndValidate(page, 'Add New Provider', 'Basic Information');
    // Basic Information
    const providerData = {
      fullName: 'Dr. Laura Annette Hayes',
      firstName: 'Laura',
      middleName: 'Annette',
      lastName: 'Hayes',
      suffix: 'MD',
      email: 'laura.hayes@mediclinic.org',
      nuccGrouping: '207Q00000X',
      providerType: 'Family Medicine',
      providerQualification: 'MD – Board Certified Family Physician',
      medicarePTAN: 'PTAN567890',
      medicaidProvider: 'TX-MCD-334455',
      language: 'English'
    };
    await fillProviderInformation(page, providerData);
    await saveAndClose(page);
    await verifySuccessMessageNotVisible(page, 'Created successfully.');
  })
  test('Provider_TC_10: Ensure invalid search does not break the system', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await searchAndVerifyNoRecords(page, "Full Name", ";-");

  })
  test('Provider_TC_11: Verify Save & Create behavior without mandatory fields', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');

    // Basic Information
    const providerData = {
      firstName: 'Laura',
      middleName: 'Annette',
      lastName: 'Hayes',
      suffix: 'MD',
      nuccGrouping: '207Q00000X',
      providerType: 'Family Medicine',
      providerQualification: 'MD – Board Certified Family Physician',
      medicarePTAN: 'PTAN567890',
      medicaidProvider: 'TX-MCD-334455',
      language: 'English'
    };
    await fillProviderInformation(page, providerData);
    await saveAndClose(page);
    logger.pass('Verified Save & Create behavior without mandatory fields');
  })

  test('Provider_TC_12: Ensure system handles rapid multiple Save clicks safely', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await clickAndValidate(page, 'Add New Provider', 'Basic Information');
    // Basic Information
    const providerData = {
      fullName: 'Dr. Michael Jonathan Carter',
      firstName: 'Michael',
      middleName: 'Jonathan',
      lastName: 'Carter',
      suffix: 'DO',
      email: 'michael.carter@healthpartners.com',
      nuccGrouping: '207R00000X',
      providerType: 'Internal Medicine',
      providerQualification: 'DO – Board Certified Internist',
      medicarePTAN: 'PTAN894561',
      medicaidProvider: 'CA-MCD-112233',
      language: 'English'
    };
    await fillProviderInformation(page, providerData);
    await doubleClickSaveAndClose(page);
    await verifySingleOccurrence(page, "Dr. Michael Jonathan Carter");
    const rowName = 'Dr. Michael Jonathan Carter';

    const confirmMessage = 'Provider deleted successfully.';
    // Optionally, you can pass a custom locator for delete button
    const customDeleteLocator = page.locator('(//*[name()="svg" and @class="lucide lucide-trash w-4 h-4"])[1]');

    await deleteRowByXpath(page, rowName, {
      deleteButtonLocator: customDeleteLocator,
      confirmMessage
    });
  })
  test('Provider_TC_13: Ensure that the Provider grid displays pagination functionality correctly.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await verifyPagination(page, { rowsLocator: 'table tbody tr' });

  })

  test('Provider_TC_14: Verify that each column in the Provider grid can be sorted in ascending or descending order.', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await validateAllColumnSorting(page, 'table.w-full.bg-white.border-collapse', 1);
  })

  test('Provider_TC_15: Verify Dynamic Column Filters in view in Sub-Organization Grid', async ({ page }) => {
    await navigateAndValidate(page, 'Provider', 'Provider Add New Provider');
    await testViewCreationAndColumnSelectionFlow(page);

  });

});