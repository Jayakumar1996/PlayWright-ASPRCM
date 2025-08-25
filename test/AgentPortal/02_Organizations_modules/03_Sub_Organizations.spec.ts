import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test.describe('Organization Management', () => {
  test('Add New Sub Organization', async ({ page }) => {

    await test.step('🔐 Login and navigate to Organizations', async () => {
      await loginWithMicrosoftAccount(page);
    });

    // Navigate to Organizations
    await page.waitForTimeout(2000);
    if (await page.getByLabel('Organizations').getByText('Organizations').isVisible()) {
      logger.info('✅ Organizations menu visible');
      await page.getByLabel('Organizations').getByText('Organizations').click();
    } else {
      logger.info('❌ Organizations menu not visible');
    }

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
  });