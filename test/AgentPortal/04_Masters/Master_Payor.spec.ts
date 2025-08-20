import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('Payor', async ({ page }) => {
  await test.step('Login', async () => {
          await loginWithMicrosoftAccount(page);
      });

  await expect(page.getByLabel('Masters').getByText('Masters')).toBeVisible();
  await page.getByLabel('Masters').click();
  await expect(page.getByRole('link', { name: 'provider Payor' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Add New Payer' })).toBeVisible();


  //Add
  await page.getByRole('button', { name: 'Add New Payer' }).click();
  await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Payor Name' }).click();
  await page.getByRole('textbox', { name: 'Payor Name' }).fill('Blue Cross Blue Shield');
  await page.getByRole('textbox', { name: 'Payor Type' }).fill('Government');
  await page.getByText('Select Claim Submission Method').click();
  await page.getByRole('option', { name: 'EDI A' }).click();
  await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox').first().click();
  await page.getByRole('textbox').first().fill('Blue Cross Blue Shield');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Alaska' }).click();
  await page.getByRole('textbox').nth(1).click();
  await page.getByRole('textbox').nth(1).fill('www.bcbsil.com');
  await page.getByRole('textbox').nth(2).click({modifiers: ['ControlOrMeta']});
  await page.getByRole('textbox').nth(2).fill('1-800-654-9876');
  await page.getByRole('combobox', { name: 'Select Process' }).click();
  await page.getByRole('option', { name: 'Provider Credentialing' }).click();
  await page.getByRole('textbox').nth(3).fill('claims@bcbsil.com');
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();

  //Appeal Timelines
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

  //Manual forms
  await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
  await page.getByRole('textbox', { name: 'Enter Type' }).click();
  await page.getByRole('textbox', { name: 'Enter Type' }).fill('Medical Necessity Form');
  await page.getByRole('textbox', { name: 'Enter Version', exact: true }).click();
  await page.getByRole('textbox', { name: 'Enter Version', exact: true }).fill('2.0');
  await page.waitForTimeout(1000);
  await page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.text-gray-500').setInputFiles('./Upload/ASPRCM.pdf');
  await page.waitForTimeout(6000);
  await page.getByRole('textbox', { name: 'Enter Version History' }).fill('2.4');
  await page.getByRole('textbox', { name: 'Enter Specialty' }).fill('Cardiology');
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await expect(page.getByRole('button', { name: 'Save' })).toBeVisible();
  await page.getByRole('button', { name: 'Save' }).click();

  await expect(page.getByRole('button', { name: 'Save & Close' })).toBeVisible();
  await page.getByRole('button', { name: 'Save & Close' }).click();
  await expect(page.getByText('Created successfully.')).toBeVisible();


  //Edit
  await page.waitForTimeout(2000);
  await page.getByRole('row', { name: 'Blue Cross Blue Shield' }).getByRole('button').first().click();
  
  await page.getByRole('row', { name: 'Blue Cross Blue Shield Alaska' }).getByRole('button').first().click();
  await page.getByRole('combobox', { name: 'Alaska' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('textbox', { name: 'Enter Website' }).click();
  await page.getByRole('textbox', { name: 'Enter Website' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Enter Website' }).fill('');
  await page.getByRole('textbox', { name: 'Enter Website' }).fill('www.bcbsil1.com');    
  
  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.getByRole('cell', { name: 'Texas' }).first()).toBeVisible();
  await page.getByRole('row', { name: 'Prior Authorization 45 days' }).getByRole('button').first().click();
  await page.getByRole('textbox', { name: 'Enter Typical Appeal Window' }).click();
  await page.getByRole('textbox', { name: 'Enter Typical Appeal Window' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Enter Typical Appeal Window' }).fill('30 days');
  await page.getByRole('combobox', { name: 'Alaska' }).click();
  await page.getByRole('option', { name: 'Texas' }).click();
  await page.getByRole('button', { name: 'Save' }).click();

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