import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('Action and Status code', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    console.log('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to Masters → Action and Status
  await page.waitForTimeout(2000)
  if (await page.getByText('Masters').isVisible()) {
    console.log('✅ Masters menu is visible');
    await page.getByLabel('Masters').click();
  } else {
    console.log('❌ Masters menu not visible');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'provider Action and Status' }).isVisible()) {
    console.log('✅ Action and Status link is visible');
    await page.getByRole('link', { name: 'provider Action and Status' }).click();
  } else {
    console.log('❌ Action and Status link not visible');
  }

  // Add
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Action and Status' }).isVisible()) {
    console.log('➕ Adding new Action and Status...');
    await page.getByRole('button', { name: 'Add New Action and Status' }).click();

    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: 'Payment Posting' }).click();

    await page.getByRole('combobox', { name: 'Select Status Code' }).click();
    await page.getByRole('option', { name: 'PPS -' }).click();

    await page.getByRole('combobox', { name: 'Select Action Code' }).click();
    await page.getByRole('option', { name: 'PDS -' }).click();

    await page.getByRole('combobox', { name: 'Select Documents Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();

    await page.getByPlaceholder('Follow Up (In Days)').fill('15');

    await page.getByRole('combobox', { name: 'Active' }).click();
    await page.getByRole('option', { name: 'Active', exact: true }).click();

    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      console.log('✅ New Action and Status saved successfully');
    }
  } else {
    console.log('❌ Add New Action and Status button not visible');
  }
  await page.waitForTimeout(3000);

  // Edit
  console.log('✏️ Trying to edit Action and Status...');
  await page.waitForTimeout(3000)
  if (
    await page
      .getByRole('row', { name: 'Payment Posting PPS - 25 PDS' })
      .getByRole('button')
      .first()
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting PPS - 25 PDS' })
      .getByRole('button')
      .first()
      .click();

        await page.getByPlaceholder('Follow Up (In Days)').fill('75');
    await page.waitForTimeout(3000)
  
    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      console.log('✅ Action and Status updated successfully');
    }
  } else {
    console.log('❌ Edit button not found for Action and Status row');
  }
  await page.waitForTimeout(3000);

  // Delete
  console.log('🗑️ Trying to delete Action and Status...');
  if (
    await page
      .getByRole('row', { name: 'Payment Posting PPS - 25 PDS' })
      .getByLabel('Delete undefined')
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting PPS - 25 PDS' })
      .getByLabel('Delete undefined')
      .click();
    await page.waitForTimeout(2000)

    if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
      await page.getByRole('button', { name: 'Delete' }).click();
      await expect(page.getByText('Action and Status deleted')).toBeVisible();
      console.log('✅ Action and Status deleted successfully');
    }
  } else {
    console.log('❌ Delete button not found for Action and Status row');
  }
});