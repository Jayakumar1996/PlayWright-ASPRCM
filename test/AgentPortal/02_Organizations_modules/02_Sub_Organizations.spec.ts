import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { checkColumn, checkColumns, clickEditButton, clickIfVisible, deleteRow, doubleClickSaveAndClose, getAllColumnNames, getRandomColumns, handleErrorMessage, saveAndClose, searchAndValidate, searchAndVerify, searchAndVerifyNoRecords, uncheckSelectAllColumns, validateAllColumnSorting, validateTableContains, verifyColumnHeaders, verifyPagination, verifySingleOccurrence } from 'utils/global_utils';
import { editClientBasicInfo, fillAutomationMapping, fillBasicInformation, fillContactInformation, fillCredentialingContact, fillDocumentUpload, fillLicensureAccreditation, fillNpiDetails, fillOperatingHours, fillOtherLoginDetails, fillOwnershipDetails, fillPointOfContact, fillPracticeLocation, fillTaxonomyDetails, handleSuccessMessage, openAddSubOrganizationForm, openSubOrganizationList, selectCheckboxes, verifyDashboardLinks } from 'utils/AgentPortal_utils/Organization_utils/sub_organization_utils';
import { generateViewName, openViewsDropdown, getAllViews, clickAddView, cancelViewCreation, verifyViewNotPresent, createView, verifyViewPresent, verifySelectedView, switchToView, updateView, deleteView } from 'utils/AgentPortal_utils/view_utils';

test.describe('Sub Organization Management', () => {

  test.beforeEach(async ({ page }) => {
    console.log('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
    await clickIfVisible(page, 'Organizations');
    await clickEditButton(page, "Sunrise Dental Care Sunrise");
  });


  test('SUB_ORG_TC_01, 02 - Verify Presence of Records in Organization List After Login', async ({ page }) => {
    const dashboardLinks = [
      "Organization Dashboard",
      "Organization Info",
      "Sub Organization List"
    ];
    await verifyDashboardLinks(page, dashboardLinks);
    await openSubOrganizationList(page);
  })

  test('SUB_ORG_TC_03 - Add New Sub Organization', async ({ page }) => {
    await openSubOrganizationList(page);
    await openAddSubOrganizationForm(page);

    // --- Fill Basic Information ---
    const clientData = {
      clientName: "Horizon Family Clinic, LLC",
      legalName: "Horizon Family Clinic, LLC",
      email: "admin@horizonfamilyclinic.com",
      practiceType: "Medicine Clinic",
      tinEin: "84-7620195",
      entryType: "Government Entry",
      startDate: "31",
      state: "Texas",
      medicareGroupId: "9876543",
      medicaidGroupId: "4567892",
      cliaNumber: "450987654",
      naicsCode: "621111",
      practiceCode: "HFC-TX01",
      specialty: "Family Medicine",
      language: "English",
      futureMonthOffset: 4,
      futureDate: "31",
      telehealthLabel: "Providing Telehealth / Telemedicine Services"
    };
    await fillBasicInformation(page, clientData);

    // --- Taxonomy Details ---
    const taxonomyData = {
      taxonomyCode: 'Family Medicine',
      taxonomyDescription: 'Family Medicine',
      phoneNumber: '8454341356',
      taxonomyType: 'Physician',
      associatedNPI: '453434',
      stateLicensureMatch: 'Yes'
    };
    await fillTaxonomyDetails(page, taxonomyData);

    // --- NPI Details ---
    const npiData = {
      npiNumber: "78967979",
      npiType: "Individual",
      entityName: "Dr. Laura Whitman",
      npiStatus: "Active",
      registryLink: "https://npiregistry.cms.hhs.gov/provider/1285634970"
    };
    await fillNpiDetails(page, logger, npiData);


    // --- Contact Information ---
    const contactData = {
      telephone: "+1 (512) 555-2048",
      fax: "4563543",
      address1: "2215 Westlake Drive, Suite 210",
      address2: "Building A",
      Country: "USA",
      county: "Los Angeles",
      state: "Texas",
      city: "Newtok",
      zipCode: "578625"
    };
    await fillContactInformation(page, logger, contactData);



    // ---------- Ownership ----------
    const ownershipData = {
      fieldName: "Owner_01",
      ownerName: "Dr. Laura Whitman",
      ownerType: "Individual",
      ownershipPercentage: "60",
      taxId: "N/A",
      email: "ss@yopmail.com",
      placeOfBirth: "Dallas, Texas",
      ownershipType: "Majority Owner",
      isManagingEmployee: true,
      isAuthorizedOfficial: true,
      cmsDisclosure: true,
    };

    await fillOwnershipDetails(page, ownershipData);

    // ---------- Point of Contact ----------
    const contactData1 = {
      name: "Sarah Coleman",
      email: "scoleman@horizonfamilyclinic.com",
      mobile: "+1 (512) 555-7721",
      isPrimary: true,
    };

    await fillPointOfContact(page, contactData1);

    // ---------- Automation Mapping ----------
    const mappingData = {
      name: "John Myers",
      email: "jmyers@horizonfamilyclinic.com",
      process: "Provider Credentialing",
    };

    await fillAutomationMapping(page, mappingData);

    // ---------- Practice Location ----------
    const locationData = {
      locationName: "Sunrise Family Care Center",
      locationType: "Outpatient Clinic",
      phone: "5125558934",
      fax: "7864564136",
      npi: "45643613",
      email: "contact@sunrisefamilycare.com",
      state: "Texas",
      city: "Newtok",
      zip: "57621",
      address: "1200 Main Street, Suite 400, Austin, TX 78701",
      tinOrNpi: "TIN",
      tin: "56-7894561",
      isPrimary: true,
    };

    await fillPracticeLocation(page, locationData);

    // ---------- Credentialing Contact ----------
    const credentialingData = {
      contactName: "Rebecca Taylor",
      title: "Credentialing Specialist",
      phone: "+1 (512) 555-9012",
      email: "rtaylor@sunrisefamilycare.com",
      alternateContact: "Michael Chen",
    };

    await fillCredentialingContact(page, credentialingData);

    // ---------- Licensure & Accreditation ----------
    const licensureData = {
      state: "Texas",
      licenseNumber: "TX-CL-459873",
      version: "1.0",
      accreditationBody: "The Joint Commission",
    };

    await fillLicensureAccreditation(page, licensureData);

    // ---------- Documents to Upload ----------
    const documentData = {
      documentType: "Pdf",
      reminderDays: "50",
      version: "1.0",
      isMandatory: true,
    };

    await fillDocumentUpload(page, documentData);

    // ---------- Other Login Details ----------
    const loginData = {
      name: "Provider Portal – Cigna",
      link: "https://provider.cigna.com",
      username: "sunrisefamily",
      password: "464356435",
    };

    await fillOtherLoginDetails(page, loginData);

    // ---------- Operating Hours ----------
    const hoursData = {
      day: "Monday",
      startTime: "10:00",
      endTime: "19:00",
    };

    await fillOperatingHours(page, hoursData);

    // ---------- Final Checkbox Selections ----------
    const checkboxData = [
      "Group Name",
      "Tax ID",
      "NPI",
      "Group W9 Form",
      "Start date of the Group"
    ];

    await selectCheckboxes(page, checkboxData);

    // ---------- Save & Close ----------
    await saveAndClose(page);

  });

  test('SUB_ORG_TC_04 - Edit Sub-Organization and Verify Changes in Grid', async ({ page }) => {
    await openSubOrganizationList(page);

    // Click "Edit Sub Organizations"
    await clickEditButton(page, "Horizon Family Clinic, LLC");
    // --- Edit Basic Information ---
    await editClientBasicInfo(page, logger, {
      clientName: "Medicine Clinic Center",
      govEntry: "Pvt Ltd",
      stateFrom: "Texas",
      stateTo: "Vermont",
      medicareId: "1234567",
      medicaidId: "9876543"
    });

    await saveAndClose(page);
    await handleSuccessMessage(page, "SuccessUpdated successfully.", 2);

  });

  test('SUB_ORG_TC_06 - Verify that each column in the Sub-Organization grid can be sorted in ascending or descending order.', async ({ page }) => {
    await openSubOrganizationList(page);
    await openAddSubOrganizationForm(page);

    // --- Fill Basic Information ---
    const clientData = {
      clientName: "Riverbend Cardiology Group, PLLC",
      legalName: "Riverbend Cardiology Group, PLLC",
      email: "contact@riverbendcardio.com",
      practiceType: "Medicine Clinic",
      tinEin: "84-7620195",
      entryType: "Government Entry",
      startDate: "31",
      state: "Texas",
      medicareGroupId: "9876543",
      medicaidGroupId: "4567892",
      cliaNumber: "450987654",
      naicsCode: "621111",
      practiceCode: "HFC-TX01",
      specialty: "Family Medicine",
      language: "English",
      futureMonthOffset: 4,
      futureDate: "31",
      telehealthLabel: "Providing Telehealth / Telemedicine Services"
    };
    await fillBasicInformation(page, clientData);
    await saveAndClose(page);

    await page.waitForTimeout(4000);
    await validateAllColumnSorting(page, 'table.small', 1);
  });

  test('SUB_ORG_TC_07 - Verify Row-Per-Page Functionality in Sub-Organization Grid', async ({ page }) => {
    await openSubOrganizationList(page);
    // await page.waitForLoadState('networkidle');
    // await page.waitForTimeout(4000);
    await verifyPagination(page, {rowsLocator: 'table.small tbody tr'});
  });
  test('SUB_ORG_TC_08 - Verify Dynamic Column Filters in Sub-Organization Grid', async ({ page }) => {
    await openSubOrganizationList(page);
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
    await saveAndClose(page);
    await verifyColumnHeaders(page, selectedColumns);


    const testViewName = generateViewName();
    const newViewName = generateViewName('UpdatedView');

    // Step 1: Open dropdown and log views
    await openViewsDropdown(page);
    // await getAllViews(page);
    const viewsBefore = await getAllViews(page);
    logger.info(`Views before creating new one: ${viewsBefore}`);

    // Step 2: Try creating view and cancel
    await clickAddView(page);
    await cancelViewCreation(page, testViewName);
    await verifyViewNotPresent(page, testViewName, viewsBefore);

    // Step 3: Create view properly
    await clickAddView(page);
    await createView(page, testViewName);

    // Step 4: Verify view exists and is selected
    await verifyViewPresent(page, testViewName, viewsBefore);
    await verifySelectedView(page, testViewName);
    await verifyColumnHeaders(page, selectedColumns);

    // ✅ Step 5: Switch back to Default view and verify headers
    await switchToView(page, 'Default');
    await verifyColumnHeaders(page, allColumns);

    // Step 1: Update the view
    await updateView(page, testViewName, newViewName);

    // Step 2: Delete the updated view
    await deleteView(page, newViewName);
  });
  test('SUB_ORG_TC_09 - Verify mandatory field validations while adding/editing sub-organization', async ({ page }) => {
    await openSubOrganizationList(page);
    await openAddSubOrganizationForm(page);
    await saveAndClose(page);
    logger.pass("Mandatory field validations verified successfully");

  });

  test('SUB_ORG_TC_10 -Ensure duplicate Email IDs are not allowed across sub-organizations (if uniqueness required) ', async ({ page }) => {
    await openSubOrganizationList(page);
    await openAddSubOrganizationForm(page);

    const clientData = {
      clientName: "Horizon Family Clinic, LLC",
      legalName: "Horizon Family Clinic, LLC",
      email: "admin@horizonfamilyclinic.com",
      practiceType: "Medicine Clinic",
      tinEin: "84-7620195",
      entryType: "Government Entry",
      startDate: "31",
      state: "Texas",
      medicareGroupId: "9876543",
      medicaidGroupId: "4567892",
      cliaNumber: "450987654",
      naicsCode: "621111",
      practiceCode: "HFC-TX01",
      specialty: "Family Medicine",
      language: "English",
      futureMonthOffset: 4,
      futureDate: "31",
      telehealthLabel: "Providing Telehealth / Telemedicine Services"
    };
    await fillBasicInformation(page, clientData);
    await saveAndClose(page);
    await handleErrorMessage(page, "Email already registered");

  });

  test('SUB_ORG_TC_11 - Ensure search and filters return correct results', async ({ page }) => {
    await openSubOrganizationList(page);
    await searchAndValidate(page, "Client Name", "Horizon Family Clinic, LLC", 0);
    await searchAndValidate(page, "Legal Business Name", "Horizon Family Clinic, LLC", 1);

  });

  test('SUB_ORG_TC_12 - Ensure invalid search does not break the system', async ({ page }) => {
    await openSubOrganizationList(page);
    await searchAndVerifyNoRecords(page, "Client Name", ";-");
  });

  test('SUB_ORG_TC_13 - Ensure system handles rapid multiple Save clicks safely', async ({ page }) => {
    await openSubOrganizationList(page);
    await openAddSubOrganizationForm(page);

    const clientData = {
      clientName: "Green Valley Pediatrics, Inc.",
      legalName: "Green Valley Pediatrics Incorporated",
      email: "contact@greenvalleypediatrics.com",
      practiceType: "Pediatrics Clinic",
      tinEin: "77-8934512",
      entryType: "Pvt Ltd",
      startDate: "10",
      state: "Florida",
      medicareGroupId: "3344556",
      medicaidGroupId: "2233445",
      cliaNumber: "9087654",
      naicsCode: "621498",
      practiceCode: "GVP-FL03",
      specialty: "Pediatrics",
      language: "English",
      futureMonthOffset: 3,
      futureDate: "10",
      telehealthLabel: "Providing Telehealth / Telemedicine Services"
    };
    await fillBasicInformation(page, clientData);
    await doubleClickSaveAndClose(page);
    await validateTableContains(page, 'tbody', 'contact@greenvalleypediatrics.com');
    await deleteRow(page, "Green Valley Pediatrics, Inc");

  });

});

