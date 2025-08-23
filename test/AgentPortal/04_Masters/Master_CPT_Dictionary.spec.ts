import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('CPT', async ({ page }) => {
  await test.step('Login and navigate to Masters → CPT Dictionary', async () => {
    await loginWithMicrosoftAccount(page);
    console.log("✅ Logged in with Microsoft account");
    await page.waitForTimeout(2000)
    if (await page.getByText('Masters').isVisible()) {
      console.log("✅ Masters menu is visible");
      await page.getByLabel('Masters').click();
    } else {
      console.log("❌ Masters menu not visible");
    }
    await page.waitForTimeout(2000)
    if (await page.getByRole('link', { name: 'provider CPT Dictionary' }).isVisible()) {
      console.log("✅ CPT Dictionary link found");
      await page.getByRole('link', { name: 'provider CPT Dictionary' }).click();
    } else {
      console.log("❌ CPT Dictionary link not visible");
    }
  });

  // ---------------- ADD ----------------
  console.log("===== ADD CPT Dictionary START =====");
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New CPT Dictionary' }).isVisible()) {
    console.log("✅ Add New CPT Dictionary button visible");
    await page.getByRole('button', { name: 'Add New CPT Dictionary' }).click();
  } else {
    console.log("❌ Add button not visible, stopping test");
    return;
  }

  await expect(page.getByRole('heading', { name: 'Add CPT Dictionary' })).toBeVisible();
  console.log("✅ Add CPT Dictionary form opened");

  await page.getByRole('combobox', { name: 'Select ICD' }).click();
  await page.click("(//*[@role='option'])[1]");

  // Add diagnosis code
  await page.getByRole('combobox', { name: 'Select Diagnosis Code' }).click();
  await page.getByRole('button', { name: 'Add Diagnosis Code' }).click();

  await expect(page.getByRole('heading', { name: 'Add Diagnosis Code' })).toBeVisible();
  console.log("✅ Add Diagnosis Code popup opened");

  await page.getByRole('combobox', { name: 'Select ICD' }).click();
  await page.click("(//*[@role='option'])[1]");

  const randomDiagnosisCode = `Test-${Math.floor(Math.random() * 1000)}`;
  await page.getByRole('textbox', { name: 'Diagnosis Code', exact: true }).fill(randomDiagnosisCode);
  console.log(`📝 Diagnosis Code entered: ${randomDiagnosisCode}`);

  await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill('Test Diagnosis Code Description');
  await page.getByRole('combobox', { name: 'Active' }).click();
  await page.getByRole('option', { name: 'Active', exact: true }).click();

  await page.getByRole('button', { name: 'Save & Close' }).click();
  console.log("💾 Diagnosis Code saved");

  // Continue CPT entry
  await page.getByRole('textbox', { name: 'Diagnosis Code Description' }).fill('Test Diagnosis Code Description');
  await page.getByRole('combobox', { name: 'Select Speciality' }).click();
  await page.click("(//*[@role='option'])[1]");

  await page.getByRole('combobox', { name: 'Enter Select' }).first().click();
  await page.click("(//*[@role='option'])[1]");

  await page.getByRole('textbox', { name: 'CPT Code Description' }).fill('Office or other outpatient visit for the evaluation and management of an established patient, typically 15 minutes');
  await page.getByPlaceholder('MUE Limit').fill('25');

  await page.getByRole('combobox', { name: 'Select Billing Frequency' }).click();
  await page.getByRole('option', { name: 'Per Week' }).click();

  await page.getByRole('combobox', { name: 'Enter Select' }).click();
  await page.getByRole('option', { name: '2 Units' }).click();

  await page.getByRole('combobox', { name: 'Select Unit Type' }).click();
  await page.getByRole('option', { name: '30 Minutes' }).click();

  await page.getByRole('combobox', { name: 'Active' }).click();
  await page.getByRole('option', { name: 'Active', exact: true }).click();

  await page.getByRole('textbox', { name: 'Enter Text Area' }).fill('Testing');
  await page.getByRole('button', { name: 'Save & Close' }).click();
  await page.waitForTimeout(3000)
  if (await page.getByText('Created successfully.').isVisible()) {
    console.log("✅ CPT Dictionary created successfully");
  } else {
    console.log("❌ CPT Dictionary creation failed");
  }
  console.log("===== ADD CPT Dictionary END =====");

  // ---------------- EDIT ----------------
  console.log("===== EDIT CPT Dictionary START =====");
  await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").click();
  console.log("✅ Opened CPT Dictionary for editing");

  await page.getByRole('combobox', { name: 'Units' }).click();
  await page.getByRole('option', { name: '3 Units' }).click();

  await page.getByRole('combobox', { name: 'Minutes' }).click();
  await page.getByRole('option', { name: '15 Minutes' }).click();

  await page.getByPlaceholder('MUE Limit').fill('45');
  await page.getByRole('button', { name: 'Save & Close' }).click();
  await page.waitForTimeout(3000)
  if (await page.getByText('Updated successfully.').isVisible()) {
    console.log("✅ CPT Dictionary updated successfully");
  } else {
    console.log("❌ CPT Dictionary update failed");
  }
  console.log("===== EDIT CPT Dictionary END =====");

  // ---------------- DELETE ----------------
  console.log("===== DELETE CPT Dictionary START =====");
  await page.locator("(//button[@aria-label='Delete undefined'])[1]").click();
  console.log("🗑️ Delete button clicked");

  if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
    console.log("✅ Delete confirmation visible");
    await page.getByRole('button', { name: 'Delete' }).click();
  } else {
    console.log("❌ Delete confirmation not visible");
  }
  await page.waitForTimeout(3000)
  if (await page.getByText('CPT Dictionary deleted').isVisible()) {
    console.log("✅ CPT Dictionary deleted successfully");
  } else {
    console.log("❌ CPT Dictionary deletion failed");
  }
  console.log("===== DELETE CPT Dictionary END =====");
});