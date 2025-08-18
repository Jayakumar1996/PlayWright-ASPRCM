import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://devrcmgenie.asprcmsolutions.com/');
  await page.getByRole('button', { name: 'Login with Microsoft' }).click();
  await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill('asprcmtesting4@twilightitsolutions.com');

  await page.getByRole('button', { name: 'Next' }).click();
  await page.locator('#i0118').fill('SmartWork@123');
  await page.getByRole('button', { name: 'Sign in' }).click();
  await page.getByRole('button', { name: 'Yes' }).click();
  await page.getByRole('combobox', { name: 'Organization', exact: true }).click();
  await page.getByRole('option', { name: 'Sunrise Health Systems Inc.' }).click();
  await page.getByRole('combobox', { name: 'Sub-Organization' }).click();
  await page.getByRole('option', { name: 'Sunrise Neurology Center' }).click();
  await page.getByRole('combobox', { name: 'Process' }).click();
  await page.getByRole('option', { name: 'Provider Credentialing' }).click();
  await expect(page.getByLabel('Masters').getByText('Masters')).toBeVisible();
  await page.getByLabel('Masters').click();
  await expect(page.getByRole('link', { name: 'provider Payor' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add New Payer' })).toBeVisible();


  //Add
  await page.getByRole('button', { name: 'Add New Payer' }).click();

  await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Payer Name' }).click();
  await page.getByRole('textbox', { name: 'Payer Name' }).click();
  await page.getByRole('textbox', { name: 'Payer Name' }).fill('Blue Cross Blue Shield');
  await page.getByRole('textbox', { name: 'Payer Type' }).click();
  await page.getByRole('textbox', { name: 'Payer Type' }).fill('Government');
  await page.getByText('Select Claim Submission Method').click();
  await page.getByRole('option', { name: 'EDI A' }).click();
  await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().fill('Blue Cross Blue Shield');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('www.bcbsil.com');
  await page.getByRole('textbox').nth(2).click({
    modifiers: ['ControlOrMeta']
  });
  await page.getByRole('textbox').nth(2).fill('1-800-654-9876');
  await page.getByRole('textbox').nth(3).click();
  await page.getByRole('textbox').nth(3).fill('Submit via Availity portal');
  await page.getByRole('textbox').nth(4).click();
  await page.getByRole('textbox').nth(4).fill('claims@bcbsil.com');
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().fill('Prior Authorization');
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('45 days');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().fill('Orthopedics');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('www.humana.com/credentialing');
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
  await page.locator('[id="«r2m»"]').click();
  await page.locator('[id="«r2m»"]').fill('Medical Necessity Form');
  await page.locator('[id="«r2o»"]').click();
  await page.locator('[id="«r2o»"]').fill('v4.0');
  



  await page.locator('input[type="file"]').setInputFiles('./Upload/ASPRCM.pdf');
  await page.waitForTimeout(3000);



  await page.locator('[id="«r2r»"]').click();
  await page.locator('[id="«r2r»"]').fill('2023-09-05');
  await page.locator('[id="«r2t»"]').click();
  await page.locator('[id="«r2t»"]').fill('v3.8 → v4.0');
  await page.locator('[id="«r2v»"]').click({
    modifiers: ['ControlOrMeta']
  });
  await page.locator('[id="«r2v»"]').fill('Internal Medicine');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
  await page.getByRole('button', { name: 'Save & Close' }).click();
  await expect(page.getByText('Created successfully.')).toBeVisible();


  //Edit

  await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByRole('button').first().click();
  await page.getByRole('row', { name: 'Blue Cross Blue Shield Alaska' }).getByRole('button').first().click();
  await page.getByRole('textbox').nth(2).click();
  await page.getByRole('textbox').nth(2).fill('1-800-654-9899');
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('cell', { name: '-800-654-9899' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
  await page.getByRole('button', { name: 'Save & Close' }).click();
  await expect(page.getByText('Updated successfully.')).toBeVisible();


  //Delete

  await expect(page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByLabel('Delete undefined')).toBeVisible();
  await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByLabel('Delete undefined').click();
  await expect(page.locator('div').filter({ hasText: /^Delete$/ })).toBeVisible();
  await page.getByRole('button', { name: 'Delete' }).click();
  await expect(page.getByText('Payer deleted successfully.')).toBeVisible();

});