import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('Payor', async ({ page }) => {
  await test.step('Login', async () => {
    console.log('🔐 Logging in with Microsoft account...');
    await loginWithMicrosoftAccount(page);
    console.log('✅ Login successful');
  });

  console.log('➡️ Navigating to Masters...');
  if (await page.getByLabel('Masters').getByText('Masters').isVisible()) {
    console.log('✅ Masters menu is visible');
    await page.getByLabel('Masters').click();
  } else {
    console.log('❌ Masters menu not visible, stopping test');
    return;
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'provider Payor' }).isVisible()) {
    console.log('✅ Provider Payor link is visible');
  } else {
    console.log('❌ Provider Payor link not found');
    return;
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Payer' }).isVisible()) {
    console.log('✅ Add New Payer button found, proceeding...');
    await page.getByRole('button', { name: 'Add New Payer' }).click();
  } else {
    console.log('❌ Add New Payer button not visible');
    return;
  }

  // -------------------- Add New Payor --------------------
  console.log('🟢 Adding New Payer...');
  await page.waitForTimeout(2000)
  if (await page.getByRole('heading', { name: 'Basic Information' }).isVisible()) {
    console.log('✅ Basic Information form opened');
    await page.getByRole('textbox', { name: 'Payor Name' }).fill('Blue Cross Blue Shield');
    await page.getByRole('textbox', { name: 'Payor Type' }).fill('Government');
    console.log('📌 Filled Payor basic details');
  } else {
    console.log('❌ Basic Information form did not open');
    return;
  }

  await page.getByText('Select Claim Submission Method').click();
  await page.getByRole('option', { name: 'EDI A' }).click();
  console.log('📌 Selected Claim Submission Method: EDI A');

  // Location
  await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
  console.log('➕ Added Location row');
  await page.getByRole('textbox').first().fill('Blue Cross Blue Shield');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.bcbsil.com');
  await page.getByRole('textbox').nth(2).fill('1-800-654-9876');
  await page.getByRole('combobox', { name: 'Select Process' }).click();
  await page.getByRole('option', { name: 'Provider Credentialing' }).click();
  await page.getByRole('textbox').nth(3).fill('claims@bcbsil.com');
  console.log('📌 Location details filled');

  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
    await page.getByRole('button', { name: 'Save' }).click();
    console.log('✅ Location saved');
  } else {
    console.log('❌ Save button not visible in Location section');
  }

  // -------------------- Appeal Timelines --------------------
  console.log('➕ Adding Appeal Timelines...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Prior Authorization');
  await page.getByRole('textbox').nth(1).fill('45 days');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✅ Appeal Timelines saved');

  // -------------------- Credentialing --------------------
  console.log('➕ Adding Credentialing...');
  await page.waitForTimeout(2000)
  await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().fill('Orthopedics');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).fill('www.humana.com/credentialing');
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✅ Credentialing saved');

  // -------------------- Manual Forms --------------------
  console.log('➕ Adding Manual Forms...');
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
  console.log('✅ Manual Forms saved');

  await page.getByRole('button', { name: 'Save & Close' }).click();
  await expect(page.getByText('Created successfully.')).toBeVisible();
  console.log('🎉 Payer Created Successfully');

  // -------------------- Edit --------------------
  console.log('✏️ Editing Payer...');
  await page.waitForTimeout(2000);
  await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByRole('button').first().click();
  await page.getByRole('row', { name: 'Blue Cross Blue Shield Alaska' }).getByRole('button').first().click();
  await page.getByRole('combobox', { name: 'Alaska' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('textbox', { name: 'Enter Website' }).fill('www.bcbsil1.com');
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✅ Location updated to Texas');

  await page.getByRole('row', { name: 'Prior Authorization 45 days' }).getByRole('button').first().click();
  await page.getByRole('textbox', { name: 'Enter Typical Appeal Window' }).fill('30 days');
  await page.getByRole('combobox', { name: 'Alaska' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('button', { name: 'Save' }).click();
  console.log('✅ Appeal Timeline updated');

  await page.getByRole('button', { name: 'Save & Close' }).click();
  await expect(page.getByText('Updated successfully.')).toBeVisible();
  console.log('🎉 Payer Updated Successfully');

  // -------------------- Delete --------------------
  console.log('🗑️ Deleting Payer...');
  await page.waitForTimeout(2000)
  if (await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByLabel('Delete undefined').isVisible()) {
    await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByLabel('Delete undefined').click();
    await page.getByRole('button', { name: 'Delete' }).click();
    await expect(page.getByText('Payer deleted successfully.')).toBeVisible();
    console.log('✅ Payer Deleted Successfully');
  } else {
    console.log('❌ Delete button not found for Blue Cross Blue Shield');
  }
});