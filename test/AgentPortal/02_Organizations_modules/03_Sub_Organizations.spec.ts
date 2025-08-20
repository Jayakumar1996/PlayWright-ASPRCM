import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test.describe('Organization Management', () => {
  test('Add New Sub Organization', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      await loginWithMicrosoftAccount(page);
    });
    // Navigate to the Organization
    await page.getByLabel('Organizations').getByText('Organizations').click();
    await expect(page.getByText('Organizations Add New')).toBeVisible();
    await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
    await expect(page.getByRole('link', { name: 'Organization Dashboard' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Organization Info' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Sub Organization List' })).toBeVisible();

    // Open Sub Organization List
    await page.getByRole('link', { name: 'Sub Organization List' }).click();
    await expect(page.getByText('Sub Organizations Add New Sub')).toBeVisible();
    await page.waitForTimeout(5000);
    await expect(page.getByText('Legal Business Name↑')).toBeVisible();

    // Click "Add New Sub Organizations"
    await page.getByRole('button', { name: 'Add New Sub Organizations' }).click();
    await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();

    // Basic Information
    await page.getByRole('textbox', { name: 'Enter Client Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Legal Business Name' }).fill('Horizon Family Clinic, LLC');
    await page.getByRole('textbox', { name: 'Enter Client Email' }).fill('admin@horizonfamilyclinic.com');
    await page.getByRole('textbox', { name: 'Enter Text' }).first().fill('Medicine Clinic');
    await page.getByRole('textbox', { name: 'Enter Tax Identification Number (TIN/EIN)' }).fill('84-7620195');
    await page.getByRole('combobox', { name: 'Select', exact: true }).click();
    await page.getByRole('option', { name: 'Government Entry' }).click();
    await page.getByRole('button', { name: 'Choose date' }).first().click();
    await page.getByRole('gridcell', { name: '31' }).click();

    await page.locator('form div').filter({ hasText: 'Basic InformationClient' }).getByLabel('Select State').click();
    await page.getByRole('option', { name: 'Texas' }).click();

    await page.getByPlaceholder('Enter Medicare Group ID').fill('9876543');
    await page.getByPlaceholder('Enter Medicaid Group ID').fill('4567892');
    await page.getByPlaceholder('Enter CLIA Number').fill('450987654');
    await page.getByPlaceholder('Enter NAICS Code').fill('621111');

    await page.getByRole('textbox', { name: 'Enter Practice Code' }).fill('HFC-TX01');
    await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Family Medicine');

    await page.getByRole('combobox', { name: 'Select Languages' }).click();
    await page.getByRole('option', { name: 'English' }).click();

    await page.getByRole('button', { name: 'Choose date', exact: true }).click();
    await page.getByRole('button', { name: 'Next month' }).click();
    await page.getByRole('button', { name: 'Next month' }).click();
    await page.getByRole('button', { name: 'Next month' }).click();
    await page.getByRole('button', { name: 'Next month' }).click();
    await page.getByRole('gridcell', { name: '31' }).click();
    await page.locator('div').filter({ hasText: /^Providing Telehealth \/ Telemedicine Services$/ }).getByRole('checkbox').check();

    // Taxonomy Details
    await page.locator('div').filter({ hasText: /^Taxonomy DetailsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Taxonomy Code' }).click();
    await page.getByRole('textbox', { name: 'Enter Taxonomy Code' }).fill('Family Medicine');
    await page.getByRole('textbox', { name: 'Enter Taxonomy Description' }).fill('Family Medicine');
    await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill('8454341356');
    await page.getByRole('textbox', { name: 'Select Effective Date' }).click();
    await page.getByRole('textbox', { name: 'Select Effective Date' }).fill('2025-08-31');
    await page.getByRole('textbox', { name: 'Enter Taxonomy Type' }).fill('Physician');
    await page.getByRole('textbox', { name: 'Enter Associated NPI' }).fill('453434');
    await page.getByRole('textbox', { name: 'Enter State Licensure Match' }).fill('Yes');
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();


    // NPI Details
    await page.locator('div').filter({ hasText: /^NPI DetailsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter NPI Number' }).click();
    await page.getByRole('textbox', { name: 'Enter NPI Number' }).fill('78967979');
    await page.getByRole('textbox', { name: 'Enter NPI Type' }).click();
    await page.getByRole('textbox', { name: 'Enter NPI Type' }).fill('Individual');
    await page.getByRole('textbox', { name: 'Enter Entity Name' }).fill('Dr. Laura Whitman');
    await page.getByRole('combobox', { name: 'Select NPI Status' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();
    await page.getByRole('textbox', { name: 'Select Enumeration Date' }).fill('2015-10-03');
    await page.getByRole('textbox', { name: 'Select Deactivation Date' }).fill('2015-10-03');
    await page.getByRole('textbox', { name: 'Enter NPI Registry Link' }).fill('https://npiregistry.cms.hhs.gov/provider/1285634970');
    await page.waitForTimeout(2000);
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();


    // Contact Information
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
    await page.getByRole('textbox', { name: 'Enter Zip/Postal Code' }).click();
    await page.getByRole('textbox', { name: 'Enter Zip/Postal Code' }).fill('578625');

    // Ownership
await page.locator('div').filter({ hasText: /^Ownership TypeAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Field Name' }).fill('Owner_01');
    await page.getByRole('textbox', { name: 'Enter Owner Name' }).fill('Dr. Laura Whitman');
    await page.getByRole('textbox', { name: 'Enter Owner Type' }).fill('Individual');
    await page.getByRole('textbox', { name: 'Enter Ownership Percentage' }).fill('60');
    await page.getByRole('textbox', { name: 'Enter Tax ID (If Entity)' }).fill('N/A');
    await page.getByRole('textbox', { name: 'Enter email' }).fill('ss@yopmail.com');
    await page.getByRole('textbox', { name: 'Select Date of Birth' }).fill('1974-04-15');
    await page.getByRole('textbox', { name: 'Enter Place of Birth' }).fill('Dallas, Texas');
    // await page.getByText('No file selected').nth(1).setInputFiles('Upload/ASPRCM.pdf');
    await page.getByRole('textbox', { name: 'Enter Ownership Type' }).fill('Majority Owner');
    await page.getByRole('textbox', { name: 'Select Relationship to Entity' }).fill('Founder');
    await page.getByRole('textbox', { name: 'Select End Date' }).fill('2015-05-01');
    await page.locator('div').filter({ hasText: /^Is Managing Employee\?$/ }).getByRole('checkbox').check();
    await page.locator('div').filter({ hasText: /^Is Authorized Official\?$/ }).getByRole('checkbox').check();
    await page.locator('div').filter({ hasText: /^CMS Disclosures Required \(5% More\)\?$/ }).getByRole('checkbox').check();
        await page.waitForTimeout(1000);
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();
 

    // Point of Contact

    await page.locator('div').filter({ hasText: /^Point of ContactAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Point of Contact' })).toBeVisible();
        await page.getByRole('textbox', { name: 'Enter Name' }).fill('Sarah Coleman');
        await page.getByRole('textbox', { name: 'Enter Email ID' }).click();
        await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('scoleman@horizonfamilyclinic.com');
        await page.getByRole('textbox', { name: 'Enter Mobile Phone' }).click();
        await page.getByRole('textbox', { name: 'Enter Mobile Phone' }).fill('+1 (512) 555-7721');
        await page.getByRole('checkbox').check();
                await page.waitForTimeout(1000);
        await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
        await page.getByRole('button', { name: 'Save' }).click();
        await expect(page.getByRole('cell', { name: 'Sarah Coleman' })).toBeVisible();


    // Automation Mapping
    await page.locator('div').filter({ hasText: /^Automation MappingAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('John Myers');
    await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('jmyers@horizonfamilyclinic.com');
    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: 'Provider Credentialing' }).click();
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();


    // Practice Location(s)
    await page.locator('div').filter({ hasText: /^Practice Location\(s\)Add Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Practice Location(s)' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Practice Location Name' }).fill('Sunrise Family Care Center');
    await page.getByRole('textbox', { name: 'Enter Location Type' }).fill('Outpatient Clinic');
    await page.getByRole('textbox', { name: 'Enter Phone' }).fill('5125558934');
    await page.getByRole('textbox', { name: 'Enter Fax' }).fill('7864564136');
    await page.getByRole('textbox', { name: 'Enter Location NPI' }).fill('45643613');
    await page.getByRole('textbox', { name: 'Enter Email for Location' }).click();
    await page.getByRole('textbox', { name: 'Enter Email for Location' }).fill('contact@sunrisefamilycare.com');
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('combobox', { name: 'Select City' }).click();
    await page.getByRole('option', { name: 'Newtok' }).click();
    await page.getByRole('textbox', { name: 'Enter Zip' }).click();
    await page.getByRole('textbox', { name: 'Enter Zip' }).fill('57621');
        await page.getByRole('textbox', { name: 'Enter Address' }).fill('1200 Main Street, Suite 400, Austin, TX 78701');
    await page.getByRole('textbox', { name: 'Enter Filling under TIN / NPI' }).fill('TIN');
    await page.getByRole('textbox', { name: 'Enter TIN' }).fill('56-7894561');
    await page.getByRole('checkbox').check();
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();

    // Credentialing Contact
    await page.locator('div').filter({ hasText: /^Credentialing ContactAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Credentialing Contact' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Contact Name' }).fill('Rebecca Taylor');
    await page.getByRole('textbox', { name: 'Enter Title' }).fill('Credentialing Specialist');
    await page.getByRole('textbox', { name: 'Enter Phone Number' }).fill('+1 (512) 555-9012');
    await page.getByRole('textbox', { name: 'Enter Email Address' }).fill('rtaylor@sunrisefamilycare.com');
    await page.getByRole('textbox', { name: 'Enter Alternate Contact' }).click();
    await page.getByRole('textbox', { name: 'Enter Alternate Contact' }).fill('Michael Chen');
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();

    // Licensure & Accreditation
    await page.locator('div').filter({ hasText: /^Licensure & AccreditationAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Licensure & Accreditation' })).toBeVisible();
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'Texas' }).click();
    await page.getByRole('textbox', { name: 'Enter State Business License' }).fill('TX-CL-459873');
    await page.getByRole('textbox', { name: 'Select Expiry Date' }).click();
    await page.getByRole('textbox', { name: 'Select Expiry Date' }).fill('2027-08-15');
    await page.getByRole('textbox', { name: 'Enter Version' }).fill('1.0');
    await page.getByRole('textbox', { name: 'Enter Accreditation Body' }).fill('The Joint Commission');
    await page.getByRole('textbox', { name: 'Select Accreditation Date &' }).fill('2025-12-31');
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'TX-CL-' })).toBeVisible();


//Documents to upload
await page.locator('div').filter({ hasText: /^Documents to UploadAdd Row$/ }).getByRole('button').click();
await expect(page.getByRole('heading', { name: 'Documents to Upload' })).toBeVisible();
await page.getByRole('textbox', { name: 'Enter Document Type' }).click();
await page.getByRole('textbox', { name: 'Enter Document Type' }).fill('Pdf');
await page.getByRole('textbox', { name: 'Select Expiration Date' }).fill('2025-12-31');
await page.getByRole('textbox', { name: 'Enter Reminder Days' }).fill('50');
await page.getByRole('textbox', { name: 'Select Renew By' }).fill('2025-12-31');
await page.getByRole('textbox', { name: 'Enter Version' }).click();
await page.getByRole('textbox', { name: 'Enter Version' }).fill('1.0');
await page.getByRole('checkbox').check();
await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
await page.getByRole('button', { name: 'Save' }).click();
await expect(page.getByRole('cell', { name: 'Pdf' })).toBeVisible();

    // Other Login Details
    await page.locator('div').filter({ hasText: /^Other Login DetailsAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Other Login Details' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Name' }).fill('Provider Portal – Cigna');
    await page.getByRole('textbox', { name: 'Enter Link' }).fill('https://provider.cigna.com');
    await page.getByRole('textbox', { name: 'Enter Username' }).fill('sunrisefamily');
    await page.getByRole('textbox', { name: 'Enter Password' }).fill('464356435');
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: 'Provider Portal – Cigna' })).toBeVisible();

    //Operating Hours

    await page.locator('div').filter({ hasText: /^Operating HoursAdd Row$/ }).getByRole('button').click();
    await expect(page.getByRole('heading', { name: 'Operating Hours' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Enter Day' }).fill('20');
    await page.getByPlaceholder('Enter Start Time').fill('10:00');
    await page.getByPlaceholder('Enter End Time').fill('07:00');
    await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
    await page.getByRole('button', { name: 'Save' }).click();
    await expect(page.getByRole('cell', { name: '10:' })).toBeVisible();

    //Checkbox
    await page.getByRole('checkbox', { name: 'Group Name' }).check();
    await page.getByRole('checkbox', { name: 'Tax ID' }).check();
    await page.getByRole('checkbox', { name: 'NPI' }).check();
    await page.getByRole('checkbox', { name: 'Group W9 Form' }).check();
    await page.getByRole('checkbox', { name: 'Start date of the Group' }).check();

    // Save
    await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
    await page.getByRole('button', { name: 'Save & Close' }).click();
  });


});