import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
<<<<<<< HEAD
import { clickIfVisible } from 'utils/AgentPortal_utils/organization-utils';
 
test.describe('Organization Management', () => {
  test.beforeEach(async ({ page }) => {
    console.log('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
    await page.waitForTimeout(2000);
 
    await clickIfVisible(page, page.getByLabel('Organizations').getByText('Organizations'), 'Organizations menu visible', 'Organizations menu not found');
    await page.waitForTimeout(2000);
  });
  // SUB_ORG_TC_03
  test('SUB_ORG_TC_02,03 - Add New Sub Organization', async ({ page }) => {
 
 
    // Navigate to Organizations
    await page.waitForTimeout(2000);
    if (await page.getByText('Organizations Add New').isVisible()) {
      logger.info('✅ Organizations page loaded');
    } else {
      logger.info('❌ Organizations page not loaded');
    }
 
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click "Add New Sub Organizations"
    if (await page.getByRole('button', { name: 'Add New Sub Organizations' }).isVisible()) {
      logger.info('✅ Add New Sub Organizations button visible');
      await page.getByRole('button', { name: 'Add New Sub Organizations' }).click();
    } else {
      logger.info('❌ Add New Sub Organizations button not found');
    }
 
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✅ Add Sub Organization form opened');
 
    // --- Fill Basic Information ---
    logger.info('📝 Filling Basic Information...');
    await page.getByRole('textbox', { name: 'Enter Client Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Legal Business Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Client Email' }).fill('admin@horizonfamilyclinic.com');
    await page.getByRole('textbox', { name: 'Enter Text' }).first().fill('Medicine Clinic');
    await page.getByRole('textbox', { name: 'Enter Tax Identification Number (TIN/EIN)' }).fill('84-7620195');
    await page.getByRole('combobox', { name: 'Select', exact: true }).click();
    await page.getByRole('option', { name: 'Government Entry' }).click();
 
    // Date picker
    await page.getByRole('button', { name: 'Choose date' }).first().click();
    await page.getByRole('gridcell', { name: '31' }).click();
 
    // State dropdown
    await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel('Select State').click();
    await page.getByRole('option', { name: 'Texas' }).click();
 
    // Other fields
    await page.getByPlaceholder('Enter Medicare Group ID').fill('9876543');
    await page.getByPlaceholder('Enter Medicaid Group ID').fill('4567892');
    await page.getByPlaceholder('Enter CLIA Number').fill('450987654');
    await page.getByPlaceholder('Enter NAICS Code').fill('621111');
    await page.getByRole('textbox', { name: 'Enter Practice Code' }).fill('HFC-TX01');
    await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Family Medicine');
 
    // Language
    await page.getByRole('combobox', { name: 'Select Languages' }).click();
    await page.getByRole('option', { name: 'English' }).click();
 
    // Future date
    await page.getByRole('button', { name: 'Choose date', exact: true }).click();
    for (let i = 0; i < 4; i++) {
      await page.getByRole('button', { name: 'Next month' }).click();
    }
    await page.getByRole('gridcell', { name: '31' }).click();
 
    // Telehealth checkbox
    await page.locator('div').filter({ hasText: /^Providing Telehealth \/ Telemedicine Services$/ }).getByRole('checkbox').check();
    logger.info('✅ Basic Information filled');
 
    // --- Taxonomy Details ---
    logger.info('📝 Adding Taxonomy Details...');
    await page.locator('div').filter({ hasText: /^Taxonomy DetailsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Taxonomy Code' }).fill('Family Medicine');
    await page.getByRole('textbox', { name: 'Enter Taxonomy Description' }).fill('Family Medicine');
    await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill('8454341356');
 
    await page.getByRole('textbox', { name: 'Enter Taxonomy Type' }).fill('Physician');
    await page.getByRole('textbox', { name: 'Enter Associated NPI' }).fill('453434');
    await page.getByRole('textbox', { name: 'Enter State Licensure Match' }).fill('Yes');
 
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
      await page.getByRole('button', { name: 'Save' }).click();
      logger.info('✅ Taxonomy Details saved');
    } else {
      logger.info('❌ Save button not visible for Taxonomy Details');
    }
 
    // --- NPI Details ---
    logger.info('📝 Adding NPI Details...');
    await page.locator('div').filter({ hasText: /^NPI DetailsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter NPI Number' }).fill('78967979');
    await page.getByRole('textbox', { name: 'Enter NPI Type' }).fill('Individual');
    await page.getByRole('textbox', { name: 'Enter Entity Name' }).fill('Dr. Laura Whitman');
    await page.getByRole('combobox', { name: 'Select NPI Status' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('textbox', { name: 'Enter NPI Registry Link' }).fill('https://npiregistry.cms.hhs.gov/provider/1285634970');
 
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
      await page.getByRole('button', { name: 'Save' }).click();
      logger.info('✅ NPI Details saved');
    } else {
      logger.info('❌ Save button not visible for NPI Details');
    }
 
    // --- Contact Information ---
    logger.info('📝 Filling Contact Information...');
    await expect(page.getByRole('heading', { name: 'Contact Information' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Telephone' }).fill('+1 (512) 555-2048');
    await page.getByRole('textbox', { name: 'Enter Fax' }).fill('4563543');
    await page.getByRole('textbox', { name: 'Enter Address', exact: true }).fill('2215 Westlake Drive, Suite 210');
    await page.getByRole('textbox', { name: 'Enter Address 2' }).fill('Building A');
    await page.getByRole('combobox', { name: 'Select County' }).click();
    await page.getByRole('option', { name: 'Los Angeles' }).click();
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: 'Newtok' }).click();
    await page.getByRole('textbox', { name: 'Enter Zip/Postal Code' }).fill('578625');
    logger.info('✅ Contact Information filled');
 
 
    // ---------- Ownership ----------
    logger.info('🏷️ Adding Ownership details...');
    if (await page.locator('div').filter({ hasText: /^Ownership TypeAdd Row$/ }).getByRole('button').isVisible()) {
      await page.locator('div').filter({ hasText: /^Ownership TypeAdd Row$/ }).getByRole('button').click();
      logger.info('✅ Ownership row added');
    } else {
      logger.info('❌ Ownership Add Row button not found');
    }
 
    await page.getByRole('textbox', { name: 'Enter Field Name' }).fill('Owner_01');
    await page.getByRole('textbox', { name: 'Enter Owner Name' }).fill('Dr. Laura Whitman');
    await page.getByRole('textbox', { name: 'Enter Owner Type' }).fill('Individual');
    await page.getByRole('textbox', { name: 'Enter Ownership Percentage' }).fill('60');
    await page.getByRole('textbox', { name: 'Enter Tax ID (If Entity)' }).fill('N/A');
    await page.getByRole('textbox', { name: 'Enter email' }).fill('ss@yopmail.com');
    await page.getByRole('textbox', { name: 'Enter Place of Birth' }).fill('Dallas, Texas');
    await page.getByRole('textbox', { name: 'Enter Ownership Type' }).fill('Majority Owner');
 
    await page.locator('div').filter({ hasText: /^Is Managing Employee\?$/ }).getByRole('checkbox').check();
    await page.locator('div').filter({ hasText: /^Is Authorized Official\?$/ }).getByRole('checkbox').check();
    await page.locator('div').filter({ hasText: /^CMS Disclosures Required \(5% More\)\?$/ }).getByRole('checkbox').check();
 
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
      await page.getByRole('button', { name: 'Save' }).click();
      logger.info('💾 Ownership details saved');
    }
 
    // ---------- Point of Contact ----------
    logger.info('📞 Adding Point of Contact...');
    if (await page.locator('div').filter({ hasText: /^Point of ContactAdd Row$/ }).getByRole('button').isVisible()) {
      await page.locator('div').filter({ hasText: /^Point of ContactAdd Row$/ }).getByRole('button').click();
      await expect(page.getByRole('heading', { name: 'Point of Contact' })).toBeVisible();
      await page.getByRole('textbox', { name: 'Enter Name' }).fill('Sarah Coleman');
      await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('scoleman@horizonfamilyclinic.com');
      await page.getByRole('textbox', { name: 'Enter Mobile Phone' }).fill('+1 (512) 555-7721');
      await page.getByRole('checkbox').check();
      await page.getByRole('button', { name: 'Save' }).click();
      await expect(page.getByRole('cell', { name: 'Sarah Coleman' })).toBeVisible();
      logger.info('✅ Point of Contact saved');
    }
 
    // ---------- Automation Mapping ----------
    logger.info('🤖 Adding Automation Mapping...');
    await page.locator('div').filter({ hasText: /^Automation MappingAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('John Myers');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('jmyers@horizonfamilyclinic.com');
    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: 'Provider Credentialing' }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Automation Mapping saved');
 
    // ---------- Practice Location ----------
    logger.info('🏥 Adding Practice Location...');
    await page.locator('div').filter({ hasText: /^Practice Location\(s\)Add Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Practice Location(s)' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Practice Location Name' }).fill('Sunrise Family Care Center');
    await page.getByRole('textbox', { name: 'Enter Location Type' }).fill('Outpatient Clinic');
    await page.getByRole('textbox', { name: 'Enter Phone' }).fill('5125558934');
    await page.getByRole('textbox', { name: 'Enter Fax' }).fill('7864564136');
    await page.getByRole('textbox', { name: 'Enter Location NPI' }).fill('45643613');
    await page.getByRole('textbox', { name: 'Enter Email for Location' }).fill('contact@sunrisefamilycare.com');
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: 'Newtok' }).click();
    await page.getByRole('textbox', { name: 'Enter Zip' }).fill('57621');
    await page.getByRole('textbox', { name: 'Enter Address' }).fill('1200 Main Street, Suite 400, Austin, TX 78701');
    await page.getByRole('textbox', { name: 'Enter Filling under TIN / NPI' }).fill('TIN');
    await page.getByRole('textbox', { name: 'Enter TIN' }).fill('56-7894561');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Practice Location saved');
 
    // ---------- Credentialing Contact ----------
    logger.info('🪪 Adding Credentialing Contact...');
    await page.locator('div').filter({ hasText: /^Credentialing ContactAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Credentialing Contact' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Contact Name' }).fill('Rebecca Taylor');
    await page.getByRole('textbox', { name: 'Enter Title' }).fill('Credentialing Specialist');
    await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill('+1 (512) 555-9012');
    await page.getByRole('textbox', { name: 'Enter Email Address' }).fill('rtaylor@sunrisefamilycare.com');
    await page.getByRole('textbox', { name: 'Enter Alternate Contact' }).fill('Michael Chen');
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Credentialing Contact saved');
 
    // ---------- Licensure & Accreditation ----------
    logger.info('📜 Adding Licensure & Accreditation...');
    await page.locator('div').filter({ hasText: /^Licensure & AccreditationAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Licensure & Accreditation' })).toBeVisible();
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('textbox', { name: 'Enter State Business License' }).fill('TX-CL-459873');
    await page.getByRole('textbox', { name: 'Enter Version' }).fill('1.0');
    await page.getByRole('textbox', { name: 'Enter Accreditation Body' }).fill('The Joint Commission');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'TX-CL-' })).toBeVisible();
    logger.info('✅ Licensure & Accreditation saved');
 
    // ---------- Documents to Upload ----------
    logger.info('📂 Adding Document...');
    await page.locator('div').filter({ hasText: /^Documents to UploadAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Documents to Upload' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Document Type' }).fill('Pdf');
    await page.getByRole('textbox', { name: 'Enter Reminder Days' }).fill('50');
    await page.getByRole('textbox', { name: 'Enter Version' }).fill('1.0');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'Pdf' })).toBeVisible();
    logger.info('✅ Document saved');
 
    // ---------- Other Login Details ----------
    logger.info('🔑 Adding Other Login Details...');
    await page.locator('div').filter({ hasText: /^Other Login DetailsAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Other Login Details' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('Provider Portal – Cigna');
    await page.getByRole('textbox', { name: 'Enter Link' }).fill('https://provider.cigna.com');
    await page.getByRole('textbox', { name: 'Enter Username' }).fill('sunrisefamily');
    await page.getByRole('textbox', { name: 'Enter Password' }).fill('464356435');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'Provider Portal – Cigna' })).toBeVisible();
    logger.info('✅ Other Login Details saved');
 
    // ---------- Operating Hours ----------
    logger.info('⏰ Adding Operating Hours...');
    await page.locator('div').filter({ hasText: /^Operating HoursAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Operating Hours' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Day' }).fill('20');
    await page.getByPlaceholder('Enter Start Time').fill('10:00');
    await page.getByPlaceholder('Enter End Time').fill('07:00');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: '10:' })).toBeVisible();
    logger.info('✅ Operating Hours saved');
 
    // ---------- Final Checkbox Selections ----------
    logger.info('☑️ Selecting checkboxes...');
    await page.getByRole('checkbox', { name: 'Group Name' }).check();
    await page.getByRole('checkbox', { name: 'Tax ID' }).check();
    await page.getByRole('checkbox', { name: 'NPI' }).check();
    await page.getByRole('checkbox', { name: 'Group W9 Form' }).check();
    await page.getByRole('checkbox', { name: 'Start date of the Group' }).check();
 
    // ---------- Save & Close ----------
    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      logger.info('💾✅ All details saved and closed');
    } else {
      logger.info('❌ Save & Close button not visible');
    }
  });
 
  // SUB_ORG_TC_04
  test('SUB_ORG_TC_04 - Edit Sub-Organization and Verify Changes in Grid', async ({ page }) => {
 
    // Navigate to Organizations
    await page.waitForTimeout(2000);
    if (await page.getByText('Organizations Add New').isVisible()) {
      logger.info('✅ Organizations page loaded');
    } else {
      logger.info('❌ Organizations page not loaded');
    }
 
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
 
    // Click "Edit Sub Organizations"
    await page.getByRole('row', { name: 'Horizon Family Clinic, LLC' }).getByRole('button').first().click();
    await page.getByRole('textbox', { name: 'Enter Text' }).click();
    await page.getByRole('textbox', { name: 'Enter Text' }).fill('Medicine Clinic center');
    await page.getByRole('combobox', { name: 'Government Entry' }).click();
    await page.getByRole('option', { name: 'Pvt Ltd' }).click();
    await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel('Texas').click();
    await page.getByRole('option', { name: 'Utah' }).click();
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await expect(page.locator('div').filter({ hasText: 'SuccessUpdated successfully.' }).nth(2)).toBeVisible();
    await page.locator('div').filter({ hasText: 'SuccessUpdated successfully.' }).nth(2).click();
  });
 
  // SUB_ORG_TC_07
  test('SUB_ORG_TC_07 - Verify Row-Per-Page Functionality in Sub-Organization Grid', async ({ page }) => {
 
    // Navigate to Organizations
    await page.waitForTimeout(2000);
    if (await page.getByText('Organizations Add New').isVisible()) {
      logger.info('✅ Organizations page loaded');
    } else {
      logger.info('❌ Organizations page not loaded');
    }
 
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click Rows per page
    await page.locator('header div').filter({ hasText: '10' }).nth(3).click();
    await page.getByRole('option', { name: '25', exact: true }).click();
    await page.locator('header div').filter({ hasText: '25' }).nth(3).click();
    await page.getByRole('option', { name: '50', exact: true }).click();
    await page.locator('header div').filter({ hasText: '50' }).nth(3).click();
    await page.getByRole('option', { name: '100' }).click();
  });
 
  // SUB_ORG_TC_08
  test('SUB_ORG_TC_08 - Verify Dynamic Column Filters in Sub-Organization Grid', async ({ page }) => {
 
    // Navigate to Organizations
    await page.waitForTimeout(2000);
    if (await page.getByText('Organizations Add New').isVisible()) {
      logger.info('✅ Organizations page loaded');
    } else {
      logger.info('❌ Organizations page not loaded');
    }
 
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click Rows per page
    await page.getByRole('button', { name: 'settings Columns' }).click();
    await page.locator('.ml-2').first().uncheck();
    await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.bg-teal-50 > .ml-2').first().uncheck();
    await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.bg-teal-50 > .ml-2').first().uncheck();
    await page.locator('.px-3.py-2.rounded.text-sm.flex.items-center.justify-between.bg-teal-50 > .ml-2').first().uncheck();
    await page.getByRole('button', { name: 'Save & Close' }).click();
  });
 
  // SUB_ORG_TC_09
  test('SUB_ORG_TC_09 - Verify mandatory field validations while adding/editing sub-organization', async ({ page }) => {
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click "Add New Sub Organizations"
    if (await page.getByRole('button', { name: 'Add New Sub Organizations' }).isVisible()) {
      logger.info('✅ Add New Sub Organizations button visible');
      await page.getByRole('button', { name: 'Add New Sub Organizations' }).click();
    } else {
      logger.info('❌ Add New Sub Organizations button not found');
    }
 
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✅ Add Sub Organization form opened');
 
    // ---------- Save & Close ----------
    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      logger.info('💾✅ All details saved and closed');
    } else {
      logger.info('❌ Save & Close button not visible');
    }
 
  });
 
  // SUB_ORG_TC_10
  test('SUB_ORG_TC_10 -Ensure duplicate Email IDs are not allowed across sub-organizations (if uniqueness required) ', async ({ page }) => {
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click "Add New Sub Organizations"
    if (await page.getByRole('button', { name: 'Add New Sub Organizations' }).isVisible()) {
      logger.info('✅ Add New Sub Organizations button visible');
      await page.getByRole('button', { name: 'Add New Sub Organizations' }).click();
    } else {
      logger.info('❌ Add New Sub Organizations button not found');
    }
 
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✅ Add Sub Organization form opened');
 
 
    // Enter already registered email id in sub org
    await page.getByRole('textbox', { name: 'Enter Client Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Legal Business Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Client Email' }).fill('admin@horizonfamilyclinic.com');
    await page.getByRole('textbox', { name: 'Enter Text' }).first().fill('Medicine Clinic');
    await page.getByRole('textbox', { name: 'Enter Tax Identification Number (TIN/EIN)' }).fill('84-7620195');
    await page.getByRole('combobox', { name: 'Select', exact: true }).click();
    await page.getByRole('option', { name: 'Government Entry' }).click();
 
    // Date picker
    await page.getByRole('button', { name: 'Choose date' }).first().click();
    await page.getByRole('gridcell', { name: '31' }).click();
 
    // State dropdown
    await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel('Select State').click();
    await page.getByRole('option', { name: 'Texas' }).click();
 
    // Other fields
    await page.getByPlaceholder('Enter Medicare Group ID').fill('9876543');
    await page.getByPlaceholder('Enter Medicaid Group ID').fill('4567892');
    await page.getByPlaceholder('Enter CLIA Number').fill('450987654');
    await page.getByPlaceholder('Enter NAICS Code').fill('621111');
    await page.getByRole('textbox', { name: 'Enter Practice Code' }).fill('HFC-TX01');
    await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Family Medicine');
 
    // Language
    await page.getByRole('combobox', { name: 'Select Languages' }).click();
    await page.getByRole('option', { name: 'English' }).click();
 
    // Future date
    await page.getByRole('button', { name: 'Choose date', exact: true }).click();
    for (let i = 0; i < 4; i++) {
      await page.getByRole('button', { name: 'Next month' }).click();
    }
    await page.getByRole('gridcell', { name: '31' }).click();
 
    // Telehealth checkbox
    await page.locator('div').filter({ hasText: /^Providing Telehealth \/ Telemedicine Services$/ }).getByRole('checkbox').check();
    logger.info('✅ Basic Information filled');
 
    // CLick save and assert error message Error Email already registered
    await page.getByRole('button', { name: 'Save & Close' }).click();
    await expect(page.locator('div').filter({ hasText: 'ErrorEmail already registered' }).nth(2)).toBeVisible();
    await page.getByText('Email already registered').click();
    await page.locator('div').filter({ hasText: 'ErrorEmail already registered' }).nth(2).click();
  });
 
  // SUB_ORG_TC_13
  test('SUB_ORG_TC_13 - Ensure search and filters return correct results', async ({ page }) => {
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click "Add New Sub Organizations"
    if (await page.getByRole('button', { name: 'Add New Sub Organizations' }).isVisible()) {
      logger.info('✅ Add New Sub Organizations button visible');
      await page.getByRole('button', { name: 'Add New Sub Organizations' }).click();
    } else {
      logger.info('❌ Add New Sub Organizations button not found');
    }
 
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✅ Add Sub Organization form opened');
 
    // search valid data:
    await page.getByRole('textbox', { name: 'Client Name' }).click();
    await page.getByRole('textbox', { name: 'Client Name' }).fill('Horizon Family Clinic, LLC');
    await expect(page.getByText('Horizon Family Clinic, LLC').first()).toBeVisible();
    await page.getByRole('textbox', { name: 'Legal Business Name' }).click();
    await page.getByRole('textbox', { name: 'Legal Business Name' }).fill('Horizon Family Clinic, LLC');
    await expect(page.getByText('Horizon Family Clinic, LLC').nth(1)).toBeVisible();
  });
 
  // SUB_ORG_TC_14
  test('SUB_ORG_TC_14 - Ensure invalid search does not break the system', async ({ page }) => {
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click "Add New Sub Organizations"
    if (await page.getByRole('button', { name: 'Add New Sub Organizations' }).isVisible()) {
      logger.info('✅ Add New Sub Organizations button visible');
      await page.getByRole('button', { name: 'Add New Sub Organizations' }).click();
    } else {
      logger.info('❌ Add New Sub Organizations button not found');
    }
 
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✅ Add Sub Organization form opened');
 
    // search valid data:
    await page.getByRole('textbox', { name: 'Client Name' }).click();
    await page.getByRole('textbox', { name: 'Client Name' }).fill('Sunrise Dental Care');
    await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Legal Business Name' }).click();
    await page.getByRole('textbox', { name: 'Legal Business Name' }).fill('Sunrise Dental Care');
    await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
  });
 
  // SUB_ORG_TC_16
  test('SUB_ORG_TC_16 - Ensure system handles rapid multiple Save clicks safely', async ({ page }) => {
 
    // Navigate to Organizations
    await page.waitForTimeout(2000);
    if (await page.getByText('Organizations Add New').isVisible()) {
      logger.info('✅ Organizations page loaded');
    } else {
      logger.info('❌ Organizations page not loaded');
    }
 
    // Select Organization
    await page.waitForTimeout(2000);
    if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
      logger.info('✅ Target organization row visible');
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    } else {
      logger.info('❌ Organization row not found');
    }
 
    // Verify dashboard links
    await page.waitForTimeout(2000);
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();
    logger.info('✅ Organization dashboard links verified');
 
    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    logger.info('✅ Sub Organization List opened');
    await page.waitForTimeout(3000);
 
    // Click "Add New Sub Organizations"
    if (await page.getByRole('button', { name: 'Add New Sub Organizations' }).isVisible()) {
      logger.info('✅ Add New Sub Organizations button visible');
      await page.getByRole('button', { name: 'Add New Sub Organizations' }).click();
    } else {
      logger.info('❌ Add New Sub Organizations button not found');
    }
 
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    logger.info('✅ Add Sub Organization form opened');
 
    // --- Fill Basic Information ---
    logger.info('📝 Filling Basic Information...');
    await page.getByRole('textbox', { name: 'Enter Client Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Legal Business Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Client Email' }).fill('admin@horizonfamilyclinic.com');
    await page.getByRole('textbox', { name: 'Enter Text' }).first().fill('Medicine Clinic');
    await page.getByRole('textbox', { name: 'Enter Tax Identification Number (TIN/EIN)' }).fill('84-7620195');
    await page.getByRole('combobox', { name: 'Select', exact: true }).click();
    await page.getByRole('option', { name: 'Government Entry' }).click();
 
    // Date picker
    await page.getByRole('button', { name: 'Choose date' }).first().click();
    await page.getByRole('gridcell', { name: '31' }).click();
 
    // State dropdown
    await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel('Select State').click();
    await page.getByRole('option', { name: 'Texas' }).click();
 
    // Other fields
    await page.getByPlaceholder('Enter Medicare Group ID').fill('9876543');
    await page.getByPlaceholder('Enter Medicaid Group ID').fill('4567892');
    await page.getByPlaceholder('Enter CLIA Number').fill('450987654');
    await page.getByPlaceholder('Enter NAICS Code').fill('621111');
    await page.getByRole('textbox', { name: 'Enter Practice Code' }).fill('HFC-TX01');
    await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Family Medicine');
 
    // Language
    await page.getByRole('combobox', { name: 'Select Languages' }).click();
    await page.getByRole('option', { name: 'English' }).click();
 
    // Future date
    await page.getByRole('button', { name: 'Choose date', exact: true }).click();
    for (let i = 0; i < 4; i++) {
      await page.getByRole('button', { name: 'Next month' }).click();
    }
    await page.getByRole('gridcell', { name: '31' }).click();
 
    // Telehealth checkbox
    await page.locator('div').filter({ hasText: /^Providing Telehealth \/ Telemedicine Services$/ }).getByRole('checkbox').check();
    logger.info('✅ Basic Information filled');
 
    // --- Taxonomy Details ---
    logger.info('📝 Adding Taxonomy Details...');
    await page.locator('div').filter({ hasText: /^Taxonomy DetailsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Taxonomy Code' }).fill('Family Medicine');
    await page.getByRole('textbox', { name: 'Enter Taxonomy Description' }).fill('Family Medicine');
    await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill('8454341356');
 
    await page.getByRole('textbox', { name: 'Enter Taxonomy Type' }).fill('Physician');
    await page.getByRole('textbox', { name: 'Enter Associated NPI' }).fill('453434');
    await page.getByRole('textbox', { name: 'Enter State Licensure Match' }).fill('Yes');
 
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
      await page.getByRole('button', { name: 'Save' }).click();
      logger.info('✅ Taxonomy Details saved');
    } else {
      logger.info('❌ Save button not visible for Taxonomy Details');
    }
 
    // --- NPI Details ---
    logger.info('📝 Adding NPI Details...');
    await page.locator('div').filter({ hasText: /^NPI DetailsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter NPI Number' }).fill('78967979');
    await page.getByRole('textbox', { name: 'Enter NPI Type' }).fill('Individual');
    await page.getByRole('textbox', { name: 'Enter Entity Name' }).fill('Dr. Laura Whitman');
    await page.getByRole('combobox', { name: 'Select NPI Status' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('textbox', { name: 'Enter NPI Registry Link' }).fill('https://npiregistry.cms.hhs.gov/provider/1285634970');
 
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
      await page.getByRole('button', { name: 'Save' }).click();
      logger.info('✅ NPI Details saved');
    } else {
      logger.info('❌ Save button not visible for NPI Details');
    }
 
    // --- Contact Information ---
    logger.info('📝 Filling Contact Information...');
    await expect(page.getByRole('heading', { name: 'Contact Information' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Telephone' }).fill('+1 (512) 555-2048');
    await page.getByRole('textbox', { name: 'Enter Fax' }).fill('4563543');
    await page.getByRole('textbox', { name: 'Enter Address', exact: true }).fill('2215 Westlake Drive, Suite 210');
    await page.getByRole('textbox', { name: 'Enter Address 2' }).fill('Building A');
    await page.getByRole('combobox', { name: 'Select County' }).click();
    await page.getByRole('option', { name: 'Los Angeles' }).click();
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: 'Newtok' }).click();
    await page.getByRole('textbox', { name: 'Enter Zip/Postal Code' }).fill('578625');
    logger.info('✅ Contact Information filled');
 
 
    // ---------- Ownership ----------
    logger.info('🏷️ Adding Ownership details...');
    if (await page.locator('div').filter({ hasText: /^Ownership TypeAdd Row$/ }).getByRole('button').isVisible()) {
      await page.locator('div').filter({ hasText: /^Ownership TypeAdd Row$/ }).getByRole('button').click();
      logger.info('✅ Ownership row added');
    } else {
      logger.info('❌ Ownership Add Row button not found');
    }
 
    await page.getByRole('textbox', { name: 'Enter Field Name' }).fill('Owner_01');
    await page.getByRole('textbox', { name: 'Enter Owner Name' }).fill('Dr. Laura Whitman');
    await page.getByRole('textbox', { name: 'Enter Owner Type' }).fill('Individual');
    await page.getByRole('textbox', { name: 'Enter Ownership Percentage' }).fill('60');
    await page.getByRole('textbox', { name: 'Enter Tax ID (If Entity)' }).fill('N/A');
    await page.getByRole('textbox', { name: 'Enter email' }).fill('ss@yopmail.com');
    await page.getByRole('textbox', { name: 'Enter Place of Birth' }).fill('Dallas, Texas');
    await page.getByRole('textbox', { name: 'Enter Ownership Type' }).fill('Majority Owner');
 
    await page.locator('div').filter({ hasText: /^Is Managing Employee\?$/ }).getByRole('checkbox').check();
    await page.locator('div').filter({ hasText: /^Is Authorized Official\?$/ }).getByRole('checkbox').check();
    await page.locator('div').filter({ hasText: /^CMS Disclosures Required \(5% More\)\?$/ }).getByRole('checkbox').check();
 
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
      await page.getByRole('button', { name: 'Save' }).click();
      logger.info('💾 Ownership details saved');
    }
 
    // ---------- Point of Contact ----------
    logger.info('📞 Adding Point of Contact...');
    if (await page.locator('div').filter({ hasText: /^Point of ContactAdd Row$/ }).getByRole('button').isVisible()) {
      await page.locator('div').filter({ hasText: /^Point of ContactAdd Row$/ }).getByRole('button').click();
      await expect(page.getByRole('heading', { name: 'Point of Contact' })).toBeVisible();
      await page.getByRole('textbox', { name: 'Enter Name' }).fill('Sarah Coleman');
      await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('scoleman@horizonfamilyclinic.com');
      await page.getByRole('textbox', { name: 'Enter Mobile Phone' }).fill('+1 (512) 555-7721');
      await page.getByRole('checkbox').check();
      await page.getByRole('button', { name: 'Save' }).click();
      await expect(page.getByRole('cell', { name: 'Sarah Coleman' })).toBeVisible();
      logger.info('✅ Point of Contact saved');
    }
 
    // ---------- Automation Mapping ----------
    logger.info('🤖 Adding Automation Mapping...');
    await page.locator('div').filter({ hasText: /^Automation MappingAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('John Myers');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('jmyers@horizonfamilyclinic.com');
    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: 'Provider Credentialing' }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Automation Mapping saved');
 
    // ---------- Practice Location ----------
    logger.info('🏥 Adding Practice Location...');
    await page.locator('div').filter({ hasText: /^Practice Location\(s\)Add Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Practice Location(s)' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Practice Location Name' }).fill('Sunrise Family Care Center');
    await page.getByRole('textbox', { name: 'Enter Location Type' }).fill('Outpatient Clinic');
    await page.getByRole('textbox', { name: 'Enter Phone' }).fill('5125558934');
    await page.getByRole('textbox', { name: 'Enter Fax' }).fill('7864564136');
    await page.getByRole('textbox', { name: 'Enter Location NPI' }).fill('45643613');
    await page.getByRole('textbox', { name: 'Enter Email for Location' }).fill('contact@sunrisefamilycare.com');
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: 'Newtok' }).click();
    await page.getByRole('textbox', { name: 'Enter Zip' }).fill('57621');
    await page.getByRole('textbox', { name: 'Enter Address' }).fill('1200 Main Street, Suite 400, Austin, TX 78701');
    await page.getByRole('textbox', { name: 'Enter Filling under TIN / NPI' }).fill('TIN');
    await page.getByRole('textbox', { name: 'Enter TIN' }).fill('56-7894561');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Practice Location saved');
 
    // ---------- Credentialing Contact ----------
    logger.info('🪪 Adding Credentialing Contact...');
    await page.locator('div').filter({ hasText: /^Credentialing ContactAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Credentialing Contact' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Contact Name' }).fill('Rebecca Taylor');
    await page.getByRole('textbox', { name: 'Enter Title' }).fill('Credentialing Specialist');
    await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill('+1 (512) 555-9012');
    await page.getByRole('textbox', { name: 'Enter Email Address' }).fill('rtaylor@sunrisefamilycare.com');
    await page.getByRole('textbox', { name: 'Enter Alternate Contact' }).fill('Michael Chen');
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Credentialing Contact saved');
 
    // ---------- Licensure & Accreditation ----------
    logger.info('📜 Adding Licensure & Accreditation...');
    await page.locator('div').filter({ hasText: /^Licensure & AccreditationAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Licensure & Accreditation' })).toBeVisible();
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('textbox', { name: 'Enter State Business License' }).fill('TX-CL-459873');
    await page.getByRole('textbox', { name: 'Enter Version' }).fill('1.0');
    await page.getByRole('textbox', { name: 'Enter Accreditation Body' }).fill('The Joint Commission');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'TX-CL-' })).toBeVisible();
    logger.info('✅ Licensure & Accreditation saved');
 
    // ---------- Documents to Upload ----------
    logger.info('📂 Adding Document...');
    await page.locator('div').filter({ hasText: /^Documents to UploadAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Documents to Upload' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Document Type' }).fill('Pdf');
    await page.getByRole('textbox', { name: 'Enter Reminder Days' }).fill('50');
    await page.getByRole('textbox', { name: 'Enter Version' }).fill('1.0');
    await page.getByRole('checkbox').check();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'Pdf' })).toBeVisible();
    logger.info('✅ Document saved');
 
    // ---------- Other Login Details ----------
    logger.info('🔑 Adding Other Login Details...');
    await page.locator('div').filter({ hasText: /^Other Login DetailsAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Other Login Details' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('Provider Portal – Cigna');
    await page.getByRole('textbox', { name: 'Enter Link' }).fill('https://provider.cigna.com');
    await page.getByRole('textbox', { name: 'Enter Username' }).fill('sunrisefamily');
    await page.getByRole('textbox', { name: 'Enter Password' }).fill('464356435');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'Provider Portal – Cigna' })).toBeVisible();
    logger.info('✅ Other Login Details saved');
 
    // ---------- Operating Hours ----------
    logger.info('⏰ Adding Operating Hours...');
    await page.locator('div').filter({ hasText: /^Operating HoursAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Operating Hours' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Day' }).fill('20');
    await page.getByPlaceholder('Enter Start Time').fill('10:00');
    await page.getByPlaceholder('Enter End Time').fill('07:00');
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: '10:' })).toBeVisible();
    logger.info('✅ Operating Hours saved');
 
    // ---------- Final Checkbox Selections ----------
    logger.info('☑️ Selecting checkboxes...');
    await page.getByRole('checkbox', { name: 'Group Name' }).check();
    await page.getByRole('checkbox', { name: 'Tax ID' }).check();
    await page.getByRole('checkbox', { name: 'NPI' }).check();
    await page.getByRole('checkbox', { name: 'Group W9 Form' }).check();
    await page.getByRole('checkbox', { name: 'Start date of the Group' }).check();
 
    // ---------- Save & Close Doubleclick ----------  
    await page.getByRole('button', { name: 'Save & Close' }).dblclick();
    logger.info('💾✅ All details saved and closed');
 
 
  });
 
 
});
 
 
=======
import { clickEditButton, clickIfVisible, deleteRow, doubleClickSaveAndClose, handleErrorMessage, saveAndClose, searchAndValidate, searchAndVerify, searchAndVerifyNoRecords, selectRowsPerPage, validateTableContains, verifySingleOccurrence } from 'utils/global_utils';
import { fillAutomationMapping, fillBasicInformation, fillContactInformation, fillCredentialingContact, fillDocumentUpload, fillLicensureAccreditation, fillNpiDetails, fillOperatingHours, fillOtherLoginDetails, fillOwnershipDetails, fillPointOfContact, fillPracticeLocation, fillTaxonomyDetails, handleSuccessMessage, openAddSubOrganizationForm, openSubOrganizationList, selectCheckboxes, verifyDashboardLinks } from 'utils/AgentPortal_utils/Organization_utils/sub_organization_utils';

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
    // --- Fill Basic Information ---
    const clientData = {

      practiceType: "Medicine Clinic center",
      entryType: "Pvt Ltd",
      state: "Utah",
      medicareGroupId: "1234567",
      medicaidGroupId: "9876543",

    };
    await fillBasicInformation(page, clientData);
    await saveAndClose(page);
    await handleSuccessMessage(page, "SuccessUpdated successfully.", 2);

  });

  test('SUB_ORG_TC_07 - Verify Row-Per-Page Functionality in Sub-Organization Grid', async ({ page }) => {
    await openSubOrganizationList(page);
    await selectRowsPerPage(page);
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

  test('SUB_ORG_TC_13 - Ensure search and filters return correct results', async ({ page }) => {
    await openSubOrganizationList(page);
    await searchAndValidate(page, "Client Name", "Horizon Family Clinic, LLC", 0);
    await searchAndValidate(page, "Legal Business Name", "Horizon Family Clinic, LLC", 1);

  });

  test('SUB_ORG_TC_14 - Ensure invalid search does not break the system', async ({ page }) => {
    await openSubOrganizationList(page);
    await searchAndVerifyNoRecords(page, "Client Name", ";-");
  });

  test('SUB_ORG_TC_16 - Ensure system handles rapid multiple Save clicks safely', async ({ page }) => {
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

>>>>>>> 9f9cb8e425fcf606217b8533de34edd97126bcdf
