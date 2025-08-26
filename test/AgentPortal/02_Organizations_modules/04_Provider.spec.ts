import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test('Provider Management - Add New Provider', async ({ page }) => {

  // Step 1: Login and navigate to organizations
  await test.step('Login and navigate to organizations', async () => {
    logger.info('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Step 2: Open organization and sub-organization
  await test.step('Open organization and sub-organization', async () => {
    page.waitForTimeout(2000);
    await page.getByText('Organizations').click();
    await page.getByLabel('Organizations').getByText('Organizations').click();

    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).isVisible().catch(() => false)) {
      logger.info('✅ Organization row is visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('⚠️ Organization row not visible, changing page size...');
      await page.waitForTimeout(3000);
      await page.getByRole('combobox').filter({ hasText: '10' }).first().click();
      await page.getByRole('option', { name: '100' }).click();
      await page.waitForTimeout(3000);
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    }

    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await page.getByRole('row', { name: 'Horizon Family Clinic, LLC' }).getByRole('button').first().click();
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✅ Navigated to Sub Organization Basic Information');
  });

  // Step 3: Open Provider section and add new provider
  await test.step('Open Provider section and add new provider', async () => {
    await page.getByRole('link', { name: 'Provider' }).click();
    await expect(page.getByText('Provider Add New Provider')).toBeVisible();
    await page.getByRole('button', { name: 'Add New Provider' }).click();
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✏️ Adding new provider: Dr. Laura Annette Hayes');

    // Basic Information
    await page.getByRole('textbox', { name: 'Full Name' }).fill('Dr. Laura Annette Hayes');
    await page.getByRole('textbox', { name: 'First Name' }).fill('Laura');
    await page.getByRole('textbox', { name: 'Middle Name' }).fill('Annette');
    await page.getByRole('textbox', { name: 'Last Name' }).fill('Hayes');
    await page.getByRole('textbox', { name: 'Suffix' }).fill('MD');
    await page.getByRole('textbox', { name: 'Enter Email' }).fill('laura.hayes@mediclinic.org');
    await page.getByRole('textbox', { name: 'NUCC Grouping' }).fill('207Q00000X');
    await page.getByRole('textbox', { name: 'Provider Type' }).fill('Family Medicine');
    await page.getByRole('textbox', { name: 'Provider Qualification' }).fill('MD – Board Certified Family Physician');
    await page.getByRole('textbox', { name: 'Enter Medicare PTAN' }).fill('PTAN567890');
    await page.getByRole('textbox', { name: 'Enter Medicaid Provider' }).fill('TX-MCD-334455');

    // Language
    await page.getByRole('combobox', { name: 'Select languages spoken' }).click();
    await page.getByRole('option', { name: 'English' }).click();

    logger.info('✅ Basic Information filled');
  });

  // Step 4: Add Specialty
  await test.step('Add Specialty', async () => {
    await expect(page.getByRole('heading', { name: 'Specialty' })).toBeVisible();
    await page.locator('div').filter({ hasText: /^SpecialtyAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').fill('Family Medicine');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Specialty added and saved');
  });

  // Step 5: Fill Birth Information
  await test.step('Fill Birth Information', async () => {
    await expect(page.getByRole('heading', { name: 'Birth Information' })).toBeVisible();
    await page.locator('form div').filter({ hasText: 'Birth InformationDOBYYYY-MM-' }).getByLabel('Choose date').click();
    await page.locator('div').filter({ hasText: /^August 2025$/ }).nth(1).click();
    await page.getByRole('radio', { name: '1995' }).click();
    await page.getByRole('gridcell', { name: '12' }).click();
    await page.locator('form div').filter({ hasText: 'Birth InformationDOB1995-08-' }).getByLabel('Select Country').click();
    await page.getByRole('option', { name: 'USA' }).click();
    await page.getByText('Select State/Province').click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.locator('form div').filter({ hasText: 'Birth InformationDOB1995-08-' }).getByLabel('Select City').click();
    await page.getByRole('option', { name: 'Hooper Bay' }).click();
    await page.getByRole('combobox', { name: 'Select Gender' }).click();
    await page.getByRole('option', { name: 'Male', exact: true }).click();
    await page.getByRole('textbox', { name: 'Enter Identifies as' }).fill('No');
    await page.getByRole('textbox', { name: 'Enter Citizenship / Work' }).fill('Yes');
    await page.getByRole('combobox', { name: 'Select Authorized to work in' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();

    logger.info('✅ Birth Information filled');
  });

  // Step 6: Add Taxonomy Details
  await test.step('Add Taxonomy Details', async () => {
    await expect(page.getByRole('heading', { name: 'Taxonomy Details' })).toBeVisible();
    await page.locator('div').filter({ hasText: /^Taxonomy DetailsAdd Row$/ }).getByRole('button').click();
    await page.getByPlaceholder('Enter Taxonomy Code').fill('207Q00000X');
    await page.getByPlaceholder('Enter Taxonomy Description').fill('Family Medicine');
    await page.getByPlaceholder('Enter Primary Taxonomy').fill('Yes');
    await page.getByPlaceholder('Select Date').fill('2020-06-15');
    await page.getByPlaceholder('Enter Taxonomy Type').fill('Individual');
    await page.getByPlaceholder('Enter Associated NPI').fill('1679854321');
    await page.getByPlaceholder('Enter State Licensure Match Required').fill('Yes');
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Taxonomy Details added');
  });

  // Step 7: Add Location
  await test.step('Add Location', async () => {
    await expect(page.getByRole('heading', { name: 'Location' })).toBeVisible();
    await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill('Willow Creek Family Health');
    await page.getByRole('textbox').nth(1).fill('Clinic');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Save' }).click();
    await page.getByRole('textbox', { name: 'Street 1' }).fill('4821 Maplewood Drive');
    await page.getByRole('textbox', { name: 'Street 2' }).fill('Suite 200');
    await page.getByRole('combobox', { name: 'Select Country' }).click();
    await page.getByRole('option', { name: 'USA' }).click();
    await page.getByRole('combobox', { name: 'Select County' }).click();
    await page.getByRole('option', { name: 'Harris' }).click();
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'California' }).click();
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: 'Santa Monica' }).click();
    await page.getByRole('textbox', { name: 'Zip Code' }).fill('78731');
    await page.getByRole('textbox', { name: 'Email', exact: true }).fill('laura.hayes@willowcreekhealth.com');
    await page.getByRole('textbox', { name: 'Phone' }).fill('(512) 555-2948');

    logger.info('✅ Location details added');
  });

  // Step 8: Add NPI & CAQH
  await test.step('Add NPI & CAQH', async () => {
    await expect(page.getByRole('heading', { name: 'NPI' })).toBeVisible();
    await page.getByRole('textbox', { name: 'NPI Number' }).fill('1679854321');

    await expect(page.getByRole('heading', { name: 'CAQH' })).toBeVisible();
    await page.getByRole('textbox', { name: 'CAQH Provider ID' }).fill('11223344');
    await page.getByRole('textbox', { name: 'Username' }).fill('laurahayes');
    await page.getByRole('textbox', { name: 'Password' }).fill('LH@2020med');
    await page.getByRole('combobox', { name: 'Select Enabled' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();

    logger.info('✅ NPI and CAQH details added');
  });

  // Step 9: Education, Residency, Affiliation
  await test.step('Add Education, Residency, Affiliation', async () => {
    // Education
    await expect(page.getByRole('heading', { name: 'Education' })).toBeVisible();
    await page.locator('div').filter({ hasText: /^EducationAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill('Doctor of Medicine (MD)');
    await page.getByRole('button', { name: 'Save' }).click();

    // Residency
    await expect(page.getByRole('heading', { name: 'Residency' })).toBeVisible();
    await page.locator('div').filter({ hasText: /^ResidencyAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill('Family Medicine Residency');
    await page.getByRole('button', { name: 'Save' }).click();

    // Affiliation
    await expect(page.getByRole('heading', { name: 'Affiliation' })).toBeVisible();
    await page.locator('div').filter({ hasText: /^AffiliationAdd Row$/ }).getByRole('button').click();
    await page.getByPlaceholder('Enter Hospital Name').fill('Austin General Hospital');
    await page.getByPlaceholder('Enter Hospital Address').fill('2500 Medical Plaza Drive');
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.waitForTimeout(2000);
    await page.getByRole('option', { name: 'Twin Hills', exact: true }).click();
    await page.getByPlaceholder('Enter Zip Code').fill('78705');
    await page.getByPlaceholder('Enter Hospital Phone Number').fill('(512) 555-8700');
    await page.getByPlaceholder('Enter Hospital Fax Number').fill('(512) 555-8701');
    await page.getByPlaceholder('Enter Affiliation Type').fill('Admitting Privileges');
    await page.getByRole('combobox', { name: 'Select Current Status' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByPlaceholder('Enter Department / Unit Name').fill('Family Medicine');
    await page.getByRole('button', { name: 'Save' }).click();

    logger.info('✅ Education, Residency, Affiliation added');
  });

  // Step 10: Legal & Checklist
  await test.step('Add Legal, Other Legal, and Checklist', async () => {
    await page.getByRole('checkbox', { name: 'Have you had any federal or' }).check();
    await page.getByRole('checkbox', { name: 'Any current or past revocation, suspension, or voluntary surrender of a medical' }).check();
    await page.getByRole('checkbox', { name: 'Any current or past revocation or suspension of accreditation.' }).check();

    // Other Legal and License
    await expect(page.getByRole('heading', { name: 'Other Legal and License' })).toBeVisible();
    await page.locator('div').filter({ hasText: /^Other Legal and License InformationAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill('DEA Controlled Substance License');
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('button', { name: 'Save' }).click();

    // Checklist
    await expect(page.getByRole('heading', { name: 'Checklist' })).toBeVisible();
    await page.getByRole('checkbox', { name: 'CAQH login credentials of' }).check();
    await page.getByRole('checkbox', { name: 'Individual Providers start' }).check();
    await page.getByRole('checkbox', { name: 'Individual Providers resume' }).check();
    await page.getByRole('checkbox', { name: 'Individual Providers license' }).check();

    logger.info('✅ Legal, Other Legal, and Checklist completed');
  });

  // Step 11: Save & Close Provider
  await test.step('Save & Close Provider', async () => {
    await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    logger.info('💾 Provider added successfully and saved');
  });

});
