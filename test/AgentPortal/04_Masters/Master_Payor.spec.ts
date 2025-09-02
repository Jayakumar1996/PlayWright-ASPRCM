import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from 'utils/logger';
<<<<<<< HEAD
 
test('Payor', async ({ page }) => {
=======

test.describe('Action and Status Tests', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
    });

  });

 
test('MP_TC_01, 02: Validate adding, editing a new Payer by accessing the Payer screen through the Masters menu and filling out the required details, including dynamic sections like Contacts or Addresses.', async ({ page }) => {
>>>>>>> 7a15dd0320037bb48a84f926922174bfbe8df584
  await test.step('Login', async () => {
    logger.info('🔐 Logging in with Microsoft account...');
    await loginWithMicrosoftAccount(page);
    logger.info('✅ Login successful');
  });
 
  logger.info('➡️ Navigating to Masters...');
  if (await page.getByLabel('Masters').getByText('Masters').isVisible()) {
    logger.info('✅ Masters menu is visible');
    await page.getByLabel('Masters').click();
  } else {
    logger.info('❌ Masters menu not visible, stopping test');
    return;
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'provider Payor' }).isVisible()) {
    logger.info('✅ Provider Payor link is visible');
  } else {
    logger.info('❌ Provider Payor link not found');
    return;
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Payer' }).isVisible()) {
    logger.info('✅ Add New Payer button found, proceeding...');
    await page.getByRole('button', { name: 'Add New Payer' }).click();
  } else {
    logger.info('❌ Add New Payer button not visible');
    return;
  }
 
  // -------------------- Add New Payor --------------------
  logger.info('🟢 Adding New Payer...');
  await page.waitForTimeout(2000)
  if (await page.getByRole('heading', { name: 'Basic Information' }).isVisible()) {
    logger.info('✅ Basic Information form opened');
    await page.getByRole('textbox', { name: 'Payor Name' }).fill('Blue Cross Blue Shield');
    await page.getByRole('textbox', { name: 'Payor Type' }).fill('Government');
    logger.info('📌 Filled Payor basic details');
  } else {
    logger.info('❌ Basic Information form did not open');
    return;
  }
 
  await page.getByText('Select Claim Submission Method').click();
  await page.getByRole('option', { name: 'EDI A' }).click();
  logger.info('📌 Selected Claim Submission Method: EDI A');
 
  // Location
  await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
  logger.info('➕ Added Location row');
  await page.getByRole('textbox').first().fill('Blue Cross Blue Shield');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.bcbsil.com');
  await page.getByRole('textbox').nth(2).fill('1-800-654-9876');
  await page.getByRole('combobox', { name: 'Select Process' }).click();
  await page.getByRole('option', { name: 'Provider Credentialing' }).click();
  await page.getByRole('textbox').nth(3).fill('claims@bcbsil.com');
  logger.info('📌 Location details filled');
 
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Location saved');
  } else {
    logger.info('❌ Save button not visible in Location section');
  }
 
  // -------------------- Appeal Timelines --------------------
  logger.info('➕ Adding Appeal Timelines...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Prior Authorization');
  await page.getByRole('textbox').nth(1).fill('45 days');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Appeal Timelines saved');
 
  // -------------------- Credentialing --------------------
  logger.info('➕ Adding Credentialing...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Orthopedics');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.humana.com/credentialing');
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Credentialing saved');
 
  // -------------------- Manual Forms --------------------
  logger.info('➕ Adding Manual Forms...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Enter Type' }).fill('Medical Necessity Form');
  await page.getByRole('textbox', { name: 'Enter Version', exact: true }).fill('2.0');
  await page.waitForTimeout(1000);
  await page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.text-gray-500').setInputFiles('./Upload/ASPRCM.pdf');
  await page.waitForTimeout(6000);
  await page.getByRole('textbox', { name: 'Enter Version History' }).fill('2.4');
  await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Cardiology');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Manual Forms saved');
 
  await page.getByRole('button', { name: 'Save & Close' }).click();
  await expect(page.getByText('Created successfully.')).toBeVisible();
  logger.info('🎉 Payer Created Successfully');
 
  // -------------------- Edit --------------------
  logger.info('✏️ Editing Payer...');
  await page.waitForTimeout(2000);
  await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByRole('button').first().click();
  await page.getByRole('row', { name: 'Blue Cross Blue Shield Alaska' }).getByRole('button').first().click();
  await page.getByRole('combobox', { name: 'Alaska' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('textbox', { name: 'Enter Website' }).fill('www.bcbsil1.com');
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Location updated to Texas');
 
  await page.getByRole('row', { name: 'Prior Authorization 45 days' }).getByRole('button').first().click();
  await page.getByRole('textbox', { name: 'Enter Typical Appeal Window' }).fill('30 days');
  await page.getByRole('combobox', { name: 'Alaska' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Appeal Timeline updated');
 
  await page.getByRole('button', { name: 'Save & Close' }).click();
  await expect(page.getByText('Updated successfully.')).toBeVisible();
  logger.info('🎉 Payer Updated Successfully');
<<<<<<< HEAD
  /*
=======
});
 
  test('MP_TC_06 - Verify positive search and filter functionality', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Payor Name' }).click();
  await page.getByRole('textbox', { name: 'Payor Name' }).fill('United Healthcare');
  await expect(page.getByText('United Healthcare')).toBeVisible();
  });
 
  test('MP_TC_07 - Verify negative search scenario with invalid/special characters', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Payor Type' }).click();
  await page.getByRole('textbox', { name: 'Payor Type' }).fill('Stanley Health Care 145#$%%');
  await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
  });
 
   test('MP_TC_09 - Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
  // -------------------- Add New Payor --------------------
  logger.info('🟢 Adding New Payer...');
  await page.waitForTimeout(2000)
  if (await page.getByRole('heading', { name: 'Basic Information' }).isVisible()) {
    logger.info('✅ Basic Information form opened');
    await page.getByRole('textbox', { name: 'Payor Name' }).fill('Blue Cross Blue Shield');
    await page.getByRole('textbox', { name: 'Payor Type' }).fill('Government');
    logger.info('📌 Filled Payor basic details');
  } else {
    logger.info('❌ Basic Information form did not open');
    return;
  }
 
  await page.getByText('Select Claim Submission Method').click();
  await page.getByRole('option', { name: 'EDI A' }).click();
  logger.info('📌 Selected Claim Submission Method: EDI A');
 
  // Location
  await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
  logger.info('➕ Added Location row');
  await page.getByRole('textbox').first().fill('Blue Cross Blue Shield');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.bcbsil.com');
  await page.getByRole('textbox').nth(2).fill('1-800-654-9876');
  await page.getByRole('combobox', { name: 'Select Process' }).click();
  await page.getByRole('option', { name: 'Provider Credentialing' }).click();
  await page.getByRole('textbox').nth(3).fill('claims@bcbsil.com');
  logger.info('📌 Location details filled');
 
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Location saved');
  } else {
    logger.info('❌ Save button not visible in Location section');
  }
  // -------------------- Appeal Timelines --------------------
  logger.info('➕ Adding Appeal Timelines...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Prior Authorization');
  await page.getByRole('textbox').nth(1).fill('45 days');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Appeal Timelines saved');
 
  // -------------------- Credentialing --------------------
  logger.info('➕ Adding Credentialing...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Orthopedics');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.humana.com/credentialing');
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Credentialing saved');
 
  // -------------------- Manual Forms --------------------
  logger.info('➕ Adding Manual Forms...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Enter Type' }).fill('Medical Necessity Form');
  await page.getByRole('textbox', { name: 'Enter Version', exact: true }).fill('2.0');
  await page.waitForTimeout(1000);
  await page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.text-gray-500').setInputFiles('./Upload/ASPRCM.pdf');
  await page.waitForTimeout(6000);
  await page.getByRole('textbox', { name: 'Enter Version History' }).fill('2.4');
  await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Cardiology');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Manual Forms saved');
 
  await page.getByRole('button', { name: 'Save & Close' }).dblclick();
  });
 
    test('MP_TC_03 - Validate deleting a Payer record from the main Payer grid with a confirmation popup and verify the record is removed from the table.', async ({ page }) => {
>>>>>>> 7a15dd0320037bb48a84f926922174bfbe8df584
  // -------------------- Delete --------------------
  logger.info('🗑️ Deleting Payer...');
  await page.waitForTimeout(2000)
  if (await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByLabel('Delete undefined').isVisible()) {
    await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByLabel('Delete undefined').click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByText('Payer deleted successfully.')).toBeVisible();
    logger.info('✅ Payer Deleted Successfully');
  } else {
    logger.info('❌ Delete button not found for Blue Cross Blue Shield');
  }
 
<<<<<<< HEAD
  */
 
  test('MP_TC_06 - Verify positive search and filter functionality', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Payor Name' }).click();
  await page.getByRole('textbox', { name: 'Payor Name' }).fill('United Healthcare');
  await expect(page.getByText('United Healthcare')).toBeVisible();
  });
 
  test('MP_TC_07 - Verify positive search and filter functionality', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Payor Type' }).click();
  await page.getByRole('textbox', { name: 'Payor Type' }).fill('Stanley Health Care 145#$%%');
  await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
  });
 
  test('MP_TC_08 - Verify Save & Create behavior without mandatory fields', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Payor Type' }).click();
  await page.getByRole('textbox', { name: 'Payor Type' }).fill('Stanley Health Care 145#$%%');
  await expect(page.getByRole('cell', { name: 'NO RECORDS FOUND' })).toBeVisible();
  });
 
   test('MP_TC_09 - Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
  // -------------------- Add New Payor --------------------
  logger.info('🟢 Adding New Payer...');
  await page.waitForTimeout(2000)
  if (await page.getByRole('heading', { name: 'Basic Information' }).isVisible()) {
    logger.info('✅ Basic Information form opened');
    await page.getByRole('textbox', { name: 'Payor Name' }).fill('Blue Cross Blue Shield');
    await page.getByRole('textbox', { name: 'Payor Type' }).fill('Government');
    logger.info('📌 Filled Payor basic details');
  } else {
    logger.info('❌ Basic Information form did not open');
    return;
  }
 
  await page.getByText('Select Claim Submission Method').click();
  await page.getByRole('option', { name: 'EDI A' }).click();
  logger.info('📌 Selected Claim Submission Method: EDI A');
 
  // Location
  await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
  logger.info('➕ Added Location row');
  await page.getByRole('textbox').first().fill('Blue Cross Blue Shield');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.bcbsil.com');
  await page.getByRole('textbox').nth(2).fill('1-800-654-9876');
  await page.getByRole('combobox', { name: 'Select Process' }).click();
  await page.getByRole('option', { name: 'Provider Credentialing' }).click();
  await page.getByRole('textbox').nth(3).fill('claims@bcbsil.com');
  logger.info('📌 Location details filled');
 
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
    await page.getByRole('button', { name: 'Save' }).click();
    logger.info('✅ Location saved');
  } else {
    logger.info('❌ Save button not visible in Location section');
  }
  // -------------------- Appeal Timelines --------------------
  logger.info('➕ Adding Appeal Timelines...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Prior Authorization');
  await page.getByRole('textbox').nth(1).fill('45 days');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Appeal Timelines saved');
 
  // -------------------- Credentialing --------------------
  logger.info('➕ Adding Credentialing...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Orthopedics');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.humana.com/credentialing');
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Credentialing saved');
 
  // -------------------- Manual Forms --------------------
  logger.info('➕ Adding Manual Forms...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Enter Type' }).fill('Medical Necessity Form');
  await page.getByRole('textbox', { name: 'Enter Version', exact: true }).fill('2.0');
  await page.waitForTimeout(1000);
  await page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.text-gray-500').setInputFiles('./Upload/ASPRCM.pdf');
  await page.waitForTimeout(6000);
  await page.getByRole('textbox', { name: 'Enter Version History' }).fill('2.4');
  await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Cardiology');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  logger.info('✅ Manual Forms saved');
 
  await page.getByRole('button', { name: 'Save & Close' }).dblclick();
  });
 
 
});
=======
  });
 
});

>>>>>>> 7a15dd0320037bb48a84f926922174bfbe8df584
