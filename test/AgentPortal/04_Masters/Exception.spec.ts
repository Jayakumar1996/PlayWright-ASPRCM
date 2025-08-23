import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';

test('Exception', async ({ page }) => {
  await test.step('Login and navigate to organizations', async () => {
    console.log('🔐 Logging in with Microsoft Account...');
    await loginWithMicrosoftAccount(page);
  });

  // Navigate to Masters → Exception
  await page.waitForTimeout(2000)
  if (await page.getByLabel('Masters').getByText('Masters').isVisible()) {
    console.log('✅ Masters menu is visible');
    await page.getByLabel('Masters').click();
  } else {
    console.log('❌ Masters menu not found');
  }
  await page.waitForTimeout(2000)
  if (await page.getByRole('link', { name: 'provider Exception' }).isVisible()) {
    console.log('✅ Exception link is visible');
    await page.getByRole('link', { name: 'provider Exception' }).click();
  } else {
    console.log('❌ Exception link not found');
  }

  // Add Exception
  await page.waitForTimeout(2000)
  if (await page.getByRole('button', { name: 'Add New Exception' }).isVisible()) {
    console.log('➕ Adding new Exception...');
    await page.getByRole('button', { name: 'Add New Exception' }).click();

    await page.getByRole('combobox', { name: 'select Select' }).click();
    await page.getByRole('option', { name: 'Payment Posting' }).click();

    await page.getByRole('textbox', { name: 'Exception' }).fill('Test Posting');

    await page.getByRole('combobox', { name: 'Select Document Required' }).click();
    await page.getByRole('option', { name: 'Yes' }).click();

    await page.getByPlaceholder('Follow Up (In Days)').fill('25');

    await page.waitForTimeout(2000)

    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      await expect(page.getByText('Created successfully.')).toBeVisible();
      console.log('✅ Exception created successfully');
    }
  } else {
    console.log('❌ Add New Exception button not found');
  }

  // Edit Exception
  
  console.log('✏️ Trying to edit Exception...');
  await page.waitForTimeout(2000)
  if (
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByRole('button')
      .first()
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByRole('button')
      .first()
      .click();

    await page.getByPlaceholder('Follow Up (In Days)').fill('45');
    
    await page.waitForTimeout(2000)
    
    if (await page.getByRole('button', { name: 'Save & Close' }).isVisible()) {
      await page.getByRole('button', { name: 'Save & Close' }).click();
      await page.waitForTimeout(2000)
      await expect(page.getByText('Updated successfully.')).toBeVisible();
      console.log('✅ Exception updated successfully');
    }
  } else {
    console.log('❌ Edit button for Exception row not found');
  }

  // Delete Exception
  await page.waitForTimeout(2000)
  console.log('🗑️ Trying to delete Exception...');
  if (
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByLabel('Delete undefined')
      .isVisible()
  ) {
    await page
      .getByRole('row', { name: 'Payment Posting Test Posting' })
      .getByLabel('Delete undefined')
      .click();
    await page.waitForTimeout(2000)

    if (await page.locator('div').filter({ hasText: /^Delete$/ }).isVisible()) {
      await page.getByRole('button', { name: 'Delete' }).click();
      await expect(page.getByText('Exception Type deleted')).toBeVisible();
      await page.waitForTimeout(2000)
      console.log('✅ Exception deleted successfully');
    }
  } else {
    console.log('❌ Delete button for Exception row not found');
  }
});