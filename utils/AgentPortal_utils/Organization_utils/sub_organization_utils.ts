import { Page, expect } from "@playwright/test";
import { safeCheck, safeClick, safeFill } from "utils/global_utils";
import logger from "utils/logger";

export async function verifyDashboardLinks(page: Page, links: string[]) {
  logger.info("Verifying dashboard links");

  try {
    // Optional wait to ensure dashboard loads
    await page.waitForTimeout(2000);

    for (const linkName of links) {
      const link = page.getByRole('link', { name: linkName });
      await expect(link).toBeVisible();
      logger.pass(`Link visible: "${linkName}"`);
    }

    logger.info('All dashboard links verified successfully');

  } catch (error: any) {
    logger.error(`Error verifying dashboard links: ${error.message}`);
    throw error;
  }
}
export async function openSubOrganizationList(
  page: Page,
  linkName: string = "Sub Organization List",
  headingText: string = "Sub Organizations Add New Sub"
) {
  logger.info(`Opening "${linkName}"`);

  try {
    const link = page.getByRole("link", { name: linkName });
    await expect(link).toBeVisible();
    await link.click();
    logger.pass(`Clicked link: "${linkName}"`);

    // ✅ Wait until the heading (or some unique page element) is visible
    const heading = page.getByText(headingText);
    await expect(heading).toBeVisible();
    logger.pass(`Verified heading: "${headingText}"`);

    // Optionally wait for network to be idle if page loads dynamic data
    await page.waitForLoadState("networkidle");

  } catch (error: any) {
    logger.error(`Error opening "${linkName}": ${error.message}`);
    throw error;
  }
}


export async function openAddSubOrganizationForm(page: Page, buttonName: string = "Add New Sub Organizations", headingText: string = "Basic Information") {
  logger.info(`Checking visibility of "${buttonName}" button`);

  try {
    const addBtn = page.getByRole('button', { name: buttonName });

    if (await addBtn.isVisible()) {
      logger.info(`"${buttonName}" button is visible`);
      await addBtn.click();
      logger.info(`Clicked "${buttonName}" button`);
    } else {
      logger.warn(`"${buttonName}" button not found`);
      return;
    }

    const heading = page.getByRole('heading', { name: headingText });
    await expect(heading).toBeVisible();
    logger.info(`"${headingText}" form opened`);

  } catch (error: any) {
    logger.error(`Error opening Add Sub Organization form: ${error.message}`);
    throw error;
  }
}

//Fill form;
export async function fillBasicInformation(page: Page, data: {
  clientName?: string;
  legalName?: string;
  email?: string;
  practiceType?: string;
  tinEin?: string;
  entryType?: string;
  startDate?: string;
  state?: string;
  medicareGroupId?: string;
  medicaidGroupId?: string;
  cliaNumber?: string;
  naicsCode?: string;
  practiceCode?: string;
  specialty?: string;
  language?: string;
  futureMonthOffset?: number;
  futureDate?: string;
  telehealthLabel?: string;
}) {
  logger.info('Filling Basic Information...');

  if (data.clientName) {
    if (await page.getByRole('textbox', { name: 'Enter Client Name' }).isVisible()) {
      await page.getByRole('textbox', { name: 'Enter Client Name' }).fill(data.clientName);
      logger.info(`Filled Client Name: ${data.clientName}`);
    } else logger.warn('Client Name textbox not visible');
  }

  if (data.legalName) {
    if (await page.getByRole('textbox', { name: 'Enter Legal Business Name' }).isVisible()) {
      await page.getByRole('textbox', { name: 'Enter Legal Business Name' }).fill(data.legalName);
      logger.info(`Filled Legal Business Name: ${data.legalName}`);
    } else logger.warn('Legal Business Name textbox not visible');
  }

  if (data.email) {
    if (await page.getByRole('textbox', { name: 'Enter Client Email' }).isVisible()) {
      await page.getByRole('textbox', { name: 'Enter Client Email' }).fill(data.email);
      logger.info(`Filled Client Email: ${data.email}`);
    } else logger.warn('Client Email textbox not visible');
  }
  await page.waitForTimeout(1000);
  if (data.practiceType) {
    if (await page.getByRole('textbox', { name: 'Enter Text' }).first().isVisible()) {
      await page.getByRole('textbox', { name: 'Enter Text' }).first().fill(data.practiceType);
      logger.info(`Filled Practice Type: ${data.practiceType}`);
    } else logger.warn('Practice Type textbox not visible');
  }

  if (data.tinEin) {
    if (await page.getByRole('textbox', { name: 'Enter Tax Identification Number (TIN/EIN)' }).isVisible()) {
      await page.getByRole('textbox', { name: 'Enter Tax Identification Number (TIN/EIN)' }).fill(data.tinEin);
      logger.info(`Filled TIN/EIN: ${data.tinEin}`);
    } else logger.warn('TIN/EIN textbox not visible');
  }
  await page.waitForTimeout(1000);
  if (data.entryType) {
    if (await page.getByRole('combobox', { name: 'Select', exact: true }).isVisible()) {
      await page.getByRole('combobox', { name: 'Select', exact: true }).click();
      await page.getByRole('option', { name: data.entryType }).click();
      logger.info(`Selected Entry Type: ${data.entryType}`);
    } else logger.warn('Entry Type dropdown not visible');
  }
  await page.waitForTimeout(1000);
  if (data.state) {
    if (await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel('Select State').isVisible()) {
      await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel('Select State').click();
      await page.getByRole('option', { name: data.state }).click();
      logger.info(`Selected State: ${data.state}`);
    } else logger.warn('State dropdown not visible');
  }

  // Other fields
  if (data.medicareGroupId) await page.getByPlaceholder('Enter Medicare Group ID').fill(data.medicareGroupId);
  if (data.medicareGroupId) logger.info(`Filled Medicare Group ID: ${data.medicareGroupId}`);

  if (data.medicaidGroupId) await page.getByPlaceholder('Enter Medicaid Group ID').fill(data.medicaidGroupId);
  if (data.medicaidGroupId) logger.info(`Filled Medicaid Group ID: ${data.medicaidGroupId}`);

  if (data.cliaNumber) await page.getByPlaceholder('Enter CLIA Number').fill(data.cliaNumber);
  if (data.cliaNumber) logger.info(`Filled CLIA Number: ${data.cliaNumber}`);

  if (data.naicsCode) await page.getByPlaceholder('Enter NAICS Code').fill(data.naicsCode);
  if (data.naicsCode) logger.info(`Filled NAICS Code: ${data.naicsCode}`);

  if (data.practiceCode) await page.getByRole('textbox', { name: 'Enter Practice Code' }).fill(data.practiceCode);
  if (data.practiceCode) logger.info(`Filled Practice Code: ${data.practiceCode}`);

  if (data.specialty) await page.getByRole('textbox', { name: 'Enter Specialty' }).fill(data.specialty);
  if (data.specialty) logger.info(`Filled Specialty: ${data.specialty}`);

  // Language
  if (data.language) {
    if (await page.getByRole('combobox', { name: 'Select Languages' }).isVisible()) {
      await page.getByRole('combobox', { name: 'Select Languages' }).click();
      await page.getByRole('option', { name: data.language }).click();
      logger.info(`Selected Language: ${data.language}`);
    } else logger.warn('Language dropdown not visible');
  }

  // // Future date
  // if (data.futureDate) {
  //   if (await page.getByRole('button', { name: 'Choose date', exact: true }).isVisible()) {
  //     await page.getByRole('button', { name: 'Choose date', exact: true }).click();
  //     if (data.futureMonthOffset) {
  //       for (let i = 0; i < data.futureMonthOffset; i++) {
  //         await page.getByRole('button', { name: 'Next month' }).click();
  //       }
  //     }
  //     await page.getByRole('gridcell', { name: data.futureDate }).click();
  //     logger.info(`Selected Future Date: ${data.futureDate}`);
  //   } else logger.warn('Future Date picker not visible');
  // }

  // Telehealth checkbox
  if (data.telehealthLabel) {
    const checkbox = page.locator('div').filter({ hasText: new RegExp(`^${data.telehealthLabel}$`) }).getByRole('checkbox');
    if (await checkbox.isVisible()) {
      await checkbox.check();
      logger.info(`Checked Telehealth: ${data.telehealthLabel}`);
    } else logger.warn(`Telehealth checkbox "${data.telehealthLabel}" not visible`);
  }

  logger.info('Basic Information filled successfully');
}

export async function fillTaxonomyDetails(page: Page, data: {
  taxonomyCode?: string;
  taxonomyDescription?: string;
  phoneNumber?: string;
  taxonomyType?: string;
  associatedNPI?: string;
  stateLicensureMatch?: string;
}) {
  logger.info('Adding Taxonomy Details...');

  // Click Add Row
  const addRowBtn = page.locator('div').filter({ hasText: /^Taxonomy DetailsAdd Row$/ }).getByRole('button');
  if (await addRowBtn.isVisible()) {
    await addRowBtn.click();
    logger.info('Clicked "Add Row" for Taxonomy Details');
  } else {
    logger.warn('Add Row button not visible for Taxonomy Details');
    return;
  }

  // Fill fields dynamically with if-else checks
  if (data.taxonomyCode) {
    await page.getByRole('textbox', { name: 'Enter Taxonomy Code' }).fill(data.taxonomyCode);
    logger.info(`Filled Taxonomy Code: ${data.taxonomyCode}`);
  }

  if (data.taxonomyDescription) {
    await page.getByRole('textbox', { name: 'Enter Taxonomy Description' }).fill(data.taxonomyDescription);
    logger.info(`Filled Taxonomy Description: ${data.taxonomyDescription}`);
  }

  if (data.phoneNumber) {
    await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill(data.phoneNumber);
    logger.info(`Filled Phone Number: ${data.phoneNumber}`);
  }

  if (data.taxonomyType) {
    await page.getByRole('textbox', { name: 'Enter Taxonomy Type' }).fill(data.taxonomyType);
    logger.info(`Filled Taxonomy Type: ${data.taxonomyType}`);
  }

  if (data.associatedNPI) {
    await page.getByRole('textbox', { name: 'Enter Associated NPI' }).fill(data.associatedNPI);
    logger.info(`Filled Associated NPI: ${data.associatedNPI}`);
  }

  if (data.stateLicensureMatch) {
    await page.getByRole('textbox', { name: 'Enter State Licensure Match' }).fill(data.stateLicensureMatch);
    logger.info(`Filled State Licensure Match: ${data.stateLicensureMatch}`);
  }

  // Save button
  const saveBtn = page.getByRole('button', { name: 'Save' });
  if (await saveBtn.isVisible()) {
    await saveBtn.click();
    logger.info('Taxonomy Details saved successfully');
  } else {
    logger.warn('Save button not visible for Taxonomy Details');
  }
}

// Reusable function for NPI Details
export async function fillNpiDetails(page, logger, npiData) {
  logger.info(`Adding NPI Details for: ${npiData.entityName}`);

  // Open Add Row
  await page.locator('div').filter({ hasText: /^NPI DetailsAdd Row$/ }).getByRole('button').click();

  // Fill fields dynamically
  if (npiData.npiNumber) {
    await page.getByRole('textbox', { name: 'Enter NPI Number' }).fill(npiData.npiNumber);
    logger.info(`Entered NPI Number: ${npiData.npiNumber}`);
  }

  if (npiData.npiType) {
    await page.getByRole('textbox', { name: 'Enter NPI Type' }).fill(npiData.npiType);
    logger.info(`Entered NPI Type: ${npiData.npiType}`);
  }

  if (npiData.entityName) {
    await page.getByRole('textbox', { name: 'Enter Entity Name' }).fill(npiData.entityName);
    logger.info(`Entered Entity Name: ${npiData.entityName}`);
  }

  if (npiData.npiStatus) {
    await page.getByRole('combobox', { name: 'Select NPI Status' }).click();
    await page.getByRole('option', { name: npiData.npiStatus, exact: true }).click();
    logger.info(`Selected NPI Status: ${npiData.npiStatus}`);
  }

  if (npiData.registryLink) {
    await page.getByRole('textbox', { name: 'Enter NPI Registry Link' }).fill(npiData.registryLink);
    logger.info(`Entered NPI Registry Link: ${npiData.registryLink}`);
  }

  // Save logic
  if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('NPI Details saved successfully');
  } else {
    logger.info('Save button not visible for NPI Details');
  }
}
// Reusable function for Contact Information
export async function fillContactInformation(page, logger, contactData) {
  logger.info('Filling Contact Information...');

  // Verify section is visible
  await expect(page.getByRole('heading', { name: 'Contact Information' })).toBeVisible();

  if (contactData.telephone) {
    await page.getByRole('textbox', { name: 'Enter Telephone' }).fill(contactData.telephone);
    logger.info(`Entered Telephone: ${contactData.telephone}`);
  }

  if (contactData.fax) {
    await page.getByRole('textbox', { name: 'Enter Fax' }).fill(contactData.fax);
    logger.info(`Entered Fax: ${contactData.fax}`);
  }

  if (contactData.address1) {
    await page.getByRole('textbox', { name: 'Enter Address', exact: true }).fill(contactData.address1);
    logger.info(`Entered Address: ${contactData.address1}`);
  }

  if (contactData.address2) {
    await page.getByRole('textbox', { name: 'Enter Address 2' }).fill(contactData.address2);
    logger.info(`Entered Address 2: ${contactData.address2}`);
  }

  if (contactData.county) {
    await page.getByRole('combobox', { name: 'Select County' }).click();
    await page.getByRole('option', { name: contactData.county, exact: true }).click();
    logger.info(`Selected County: ${contactData.county}`);
  }

  if (contactData.state) {
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: contactData.state, exact: true }).click();
    logger.info(`Selected State: ${contactData.state}`);
  }

  if (contactData.city) {
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: contactData.city, exact: true }).click();
    logger.info(`Selected City: ${contactData.city}`);
  }

  if (contactData.zipCode) {
    await page.getByRole('textbox', { name: 'Enter Zip/Postal Code' }).fill(contactData.zipCode);
    logger.info(`Entered Zip/Postal Code: ${contactData.zipCode}`);
  }

  logger.info('Contact Information filled successfully');
}

export async function fillOwnershipDetails(page: Page, data: {
  fieldName: string;
  ownerName: string;
  ownerType: string;
  ownershipPercentage: string;
  taxId: string;
  email: string;
  placeOfBirth: string;
  ownershipType: string;
  isManagingEmployee: boolean;
  isAuthorizedOfficial: boolean;
  cmsDisclosure: boolean;
}) {
  logger.info("Filling Ownership details...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Ownership TypeAdd Row$/ }).getByRole('button'),
    "Add Ownership Row"
  );

  // Fill fields dynamically
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Field Name' }), data.fieldName, "Field Name");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Owner Name' }), data.ownerName, "Owner Name");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Owner Type' }), data.ownerType, "Owner Type");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Ownership Percentage' }), data.ownershipPercentage, "Ownership Percentage");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Tax ID (If Entity)' }), data.taxId, "Tax ID");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter email' }), data.email, "Email");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Place of Birth' }), data.placeOfBirth, "Place of Birth");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Ownership Type' }), data.ownershipType, "Ownership Type");

  // Checkboxes
  if (data.isManagingEmployee)
    await safeCheck(page, page.locator('div').filter({ hasText: /^Is Managing Employee\?$/ }).getByRole('checkbox'), "Managing Employee");

  if (data.isAuthorizedOfficial)
    await safeCheck(page, page.locator('div').filter({ hasText: /^Is Authorized Official\?$/ }).getByRole('checkbox'), "Authorized Official");

  if (data.cmsDisclosure)
    await safeCheck(page, page.locator('div').filter({ hasText: /^CMS Disclosures Required \(5% More\)\?$/ }).getByRole('checkbox'), "CMS Disclosure");

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Ownership Details");
}

export async function fillPointOfContact(page: Page, data: {
  name: string;
  email: string;
  mobile: string;
  isPrimary: boolean;
}) {
  logger.info("Adding Point of Contact...");

  // Add Row button
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Point of ContactAdd Row$/ }).getByRole('button'),
    "Add Point of Contact Row"
  );

  // Verify heading appears
  try {
    await expect(page.getByRole('heading', { name: 'Point of Contact' })).toBeVisible({ timeout: 5000 });
    logger.pass("Point of Contact form is visible");
  } catch {
    logger.warn("Point of Contact form not visible after clicking Add Row");
  }

  // Fill fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Name' }), data.name, "Contact Name");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Email ID' }), data.email, "Contact Email");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Mobile Phone' }), data.mobile, "Contact Mobile");

  // Primary checkbox
  if (data.isPrimary)
    await safeCheck(page, page.getByRole('checkbox'), "Primary Contact");

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Point of Contact");

  // Verify saved record
  try {
    await expect(page.getByRole('cell', { name: data.name })).toBeVisible({ timeout: 5000 });
    logger.pass(`Point of Contact saved successfully: ${data.name}`);
  } catch {
    logger.error(`Point of Contact ${data.name} not visible after save`);
  }
}

export async function fillAutomationMapping(page: Page, data: {
  name: string;
  email: string;
  process: string;
}) {
  logger.info("Adding Automation Mapping...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Automation MappingAdd Row$/ }).getByRole('button'),
    "Add Automation Mapping Row"
  );

  // Fill fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Name' }), data.name, "Name");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Email ID' }), data.email, "Email");

  // Process dropdown
  try {
    await page.getByRole('combobox', { name: 'Select Process' }).waitFor({ state: "visible", timeout: 5000 });
    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: data.process }).click();
    logger.pass(`Selected Process: ${data.process}`);
  } catch {
    logger.warn(`Process dropdown not available or option ${data.process} not found`);
  }

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Automation Mapping");

  logger.pass(`Automation Mapping saved for: ${data.name}`);
}

export async function fillPracticeLocation(page: Page, data: {
  locationName: string;
  locationType: string;
  phone: string;
  fax: string;
  npi: string;
  email: string;
  state: string;
  city: string;
  zip: string;
  address: string;
  tinOrNpi: string;
  tin: string;
  isPrimary: boolean;
}) {
  logger.info("Adding Practice Location...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Practice Location\(s\)Add Row$/ }).getByRole('button'),
    "Add Practice Location Row"
  );

  // Verify heading
  try {
    await expect(page.getByRole('heading', { name: 'Practice Location(s)' })).toBeVisible({ timeout: 5000 });
    logger.pass("Practice Location form is visible");
  } catch {
    logger.warn("Practice Location form not visible after clicking Add Row");
  }

  // Fill fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Practice Location Name' }), data.locationName, "Location Name");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Location Type' }), data.locationType, "Location Type");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Phone' }), data.phone, "Phone");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Fax' }), data.fax, "Fax");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Location NPI' }), data.npi, "NPI");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Email for Location' }), data.email, "Email");

  // State & City dropdowns
  try {
    await page.getByRole('combobox', { name: 'Select State' }).waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: data.state }).click();
    logger.pass(`Selected State: ${data.state}`);
  } catch {
    logger.warn(`State dropdown not visible or option ${data.state} not found`);
  }

  try {
    await page.getByRole('combobox', { name: 'Select City' }).waitFor({ state: 'visible', timeout: 15000 });
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: data.city }).click();
    logger.pass(`Selected City: ${data.city}`);
  } catch {
    logger.warn(`City dropdown not visible or option ${data.city} not found`);
  }

  // Continue filling remaining fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Zip' }), data.zip, "Zip");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Address' }), data.address, "Address");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Filling under TIN / NPI' }), data.tinOrNpi, "TIN/NPI Type");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter TIN' }), data.tin, "TIN");

  // Primary checkbox
  if (data.isPrimary) {
    await safeCheck(page, page.getByRole('checkbox'), "Primary Location");
  }

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Practice Location");

  logger.pass(`Practice Location saved: ${data.locationName}`);
}
export async function fillCredentialingContact(page: Page, data: {
  contactName: string;
  title: string;
  phone: string;
  email: string;
  alternateContact: string;
}) {
  logger.info("Adding Credentialing Contact...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Credentialing ContactAdd Row$/ }).getByRole('button'),
    "Add Credentialing Contact Row"
  );

  // Verify heading
  try {
    await expect(page.getByRole('heading', { name: 'Credentialing Contact' })).toBeVisible({ timeout: 5000 });
    logger.pass("Credentialing Contact form is visible");
  } catch {
    logger.warn("Credentialing Contact form not visible after clicking Add Row");
  }

  // Fill fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Contact Name' }), data.contactName, "Contact Name");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Title' }), data.title, "Title");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Phone Number' }), data.phone, "Phone Number");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Email Address' }), data.email, "Email Address");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Alternate Contact' }), data.alternateContact, "Alternate Contact");

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Credentialing Contact");

  logger.pass(`Credentialing Contact saved: ${data.contactName}`);
}
export async function fillLicensureAccreditation(page: Page, data: {
  state: string;
  licenseNumber: string;
  version: string;
  accreditationBody: string;
}) {
  logger.info("Adding Licensure & Accreditation...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Licensure & AccreditationAdd Row$/ }).getByRole('button'),
    "Add Licensure & Accreditation Row"
  );

  // Verify heading
  try {
    await expect(page.getByRole('heading', { name: 'Licensure & Accreditation' })).toBeVisible({ timeout: 5000 });
    logger.pass("Licensure & Accreditation form is visible");
  } catch {
    logger.warn("Licensure & Accreditation form not visible after clicking Add Row");
  }

  // State dropdown
  try {
    await page.getByRole('combobox', { name: 'Select State' }).waitFor({ state: 'visible', timeout: 5000 });
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: data.state }).click();
    logger.pass(`Selected State: ${data.state}`);
  } catch {
    logger.warn(`State dropdown not visible or option ${data.state} not found`);
  }

  // Fill remaining fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter State Business License' }), data.licenseNumber, "State Business License");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Version' }), data.version, "Version");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Accreditation Body' }), data.accreditationBody, "Accreditation Body");

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Licensure & Accreditation");

  // Verify saved record
  try {
    await expect(page.getByRole('cell', { name: data.licenseNumber.slice(0, 6) })).toBeVisible({ timeout: 5000 });
    logger.pass(`Licensure & Accreditation saved: ${data.licenseNumber}`);
  } catch {
    logger.error(`Licensure & Accreditation ${data.licenseNumber} not visible after save`);
  }
}

export async function fillDocumentUpload(page: Page, data: {
  documentType: string;
  reminderDays: string;
  version: string;
  isMandatory: boolean;
}) {
  logger.info("Adding Document...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Documents to UploadAdd Row$/ }).getByRole('button'),
    "Add Document Row"
  );

  // Verify heading
  try {
    await expect(page.getByRole('heading', { name: 'Documents to Upload' })).toBeVisible({ timeout: 5000 });
    logger.pass("Documents to Upload form is visible");
  } catch {
    logger.warn("Documents to Upload form not visible after clicking Add Row");
  }

  // Fill fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Document Type' }), data.documentType, "Document Type");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Reminder Days' }), data.reminderDays, "Reminder Days");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Version' }), data.version, "Version");

  // Mandatory checkbox
  if (data.isMandatory) {
    await safeCheck(page, page.getByRole('checkbox'), "Mandatory Document");
  }

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Document");

  // Verify saved record
  try {
    await expect(page.getByRole('cell', { name: data.documentType })).toBeVisible({ timeout: 5000 });
    logger.pass(`Document saved: ${data.documentType}`);
  } catch {
    logger.error(`Document ${data.documentType} not visible after save`);
  }
}

export async function fillOtherLoginDetails(page: Page, data: {
  name: string;
  link: string;
  username: string;
  password: string;
}) {
  logger.info("Adding Other Login Details...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Other Login DetailsAdd Row$/ }).getByRole('button'),
    "Add Other Login Details Row"
  );

  // Verify heading
  try {
    await expect(page.getByRole('heading', { name: 'Other Login Details' })).toBeVisible({ timeout: 5000 });
    logger.pass("Other Login Details form is visible");
  } catch {
    logger.warn("Other Login Details form not visible after clicking Add Row");
  }

  // Fill fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Name' }), data.name, "Name");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Link' }), data.link, "Link");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Username' }), data.username, "Username");
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Password' }), data.password, "Password");

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Other Login Details");

  // Verify saved record
  try {
    await expect(page.getByRole('cell', { name: data.name })).toBeVisible({ timeout: 5000 });
    logger.pass(`Other Login Details saved: ${data.name}`);
  } catch {
    logger.error(`Other Login Details ${data.name} not visible after save`);
  }
}

export async function fillOperatingHours(page: Page, data: {
  day: string;
  startTime: string;
  endTime: string;
}) {
  logger.info("Adding Operating Hours...");

  // Add Row
  await safeClick(
    page,
    page.locator('div').filter({ hasText: /^Operating HoursAdd Row$/ }).getByRole('button'),
    "Add Operating Hours Row"
  );

  // Verify heading
  try {
    await expect(page.getByRole('heading', { name: 'Operating Hours' })).toBeVisible({ timeout: 5000 });
    logger.pass("Operating Hours form is visible");
  } catch {
    logger.warn("Operating Hours form not visible after clicking Add Row");
  }

  // Fill fields
  await safeFill(page, page.getByRole('textbox', { name: 'Enter Day' }), data.day, "Day");
  await safeFill(page, page.getByPlaceholder('Enter Start Time'), data.startTime, "Start Time");
  await safeFill(page, page.getByPlaceholder('Enter End Time'), data.endTime, "End Time");

  // Save
  await safeClick(page, page.getByRole('button', { name: 'Save' }), "Save Operating Hours");

  // Verify saved record
  try {
    await expect(page.getByRole('cell', { name: data.startTime })).toBeVisible({ timeout: 5000 });
    logger.pass(`Operating Hours saved: ${data.day} ${data.startTime} - ${data.endTime}`);
  } catch {
    logger.error(`Operating Hours for ${data.day} not visible after save`);
  }
}

export async function selectCheckboxes(page: Page, checkboxNames: string[]) {
  logger.info("Selecting checkboxes...");

  for (const name of checkboxNames) {
    await safeCheck(page, page.getByRole('checkbox', { name }), `Checkbox: ${name}`);
  }

  logger.pass(`All specified checkboxes selected: ${checkboxNames.join(', ')}`);
}

export async function handleSuccessMessage(page: Page, messageText: string, index = 0) {
  try {
    const messageLocator = page.locator('div').filter({ hasText: messageText }).nth(index);
    await expect(messageLocator).toBeVisible({ timeout: 5000 });
    logger.pass(`Success message visible: "${messageText}"`);

    // Click if needed
    await safeClick(page, messageLocator, `Click on success message: "${messageText}"`);
  } catch {
    logger.warn(`Success message not visible: "${messageText}"`);
  }
}

export async function editClientBasicInfo(page, logger, {
  clientName,
  govEntry,
  stateFrom,
  stateTo,
  medicareId,
  medicaidId
}) {
  logger.info("===== EDIT CLIENT BASIC INFO START =====");
  await page.waitForTimeout(2000);
  // Client Name
  if (await page.getByRole('textbox', { name: 'Enter Text' }).count() > 0) {
    await page.getByRole('textbox', { name: 'Enter Text' }).click();
    await page.getByRole('textbox', { name: 'Enter Text' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Enter Text' }).fill(clientName);
    logger.info(`Client name entered: ${clientName}`);
  } else {
    logger.error("Client name textbox not found");
  }

  // Government Entry
  if (await page.getByRole('combobox', { name: 'Government Entry' }).count() > 0) {
    await page.getByRole('combobox', { name: 'Government Entry' }).click();
    await page.getByRole('option', { name: govEntry }).click();
    logger.info(`Government Entry selected: ${govEntry}`);
  } else {
    logger.error("Government Entry combobox not found");
  }

  // State
  if (await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel(stateFrom).count() > 0) {
    await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel(stateFrom).click();
    await page.getByRole('option', { name: stateTo }).click();
    logger.info(`State updated: ${stateFrom} → ${stateTo}`);
  } else {
    logger.error("State selector not found");
  }

  // Medicare Group ID
  if (await page.getByPlaceholder('Enter Medicare Group ID').count() > 0) {
    await page.getByPlaceholder('Enter Medicare Group ID').click();
    await page.getByPlaceholder('Enter Medicare Group ID').press('ControlOrMeta+a');
    await page.getByPlaceholder('Enter Medicare Group ID').fill(medicareId);
    logger.info(`Medicare Group ID entered: ${medicareId}`);
  } else {
    logger.error("Medicare Group ID field not found");
  }

  // Medicaid Group ID
  if (await page.getByPlaceholder('Enter Medicaid Group ID').count() > 0) {
    await page.getByPlaceholder('Enter Medicaid Group ID').click();
    await page.getByPlaceholder('Enter Medicaid Group ID').press('ControlOrMeta+a');
    await page.getByPlaceholder('Enter Medicaid Group ID').fill(medicaidId);
    logger.info(`Medicaid Group ID entered: ${medicaidId}`);
  } else {
    logger.error("Medicaid Group ID field not found");
  }

  logger.info("===== EDIT CLIENT BASIC INFO END =====");
}
