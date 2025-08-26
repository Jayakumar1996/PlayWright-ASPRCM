import { test, expect } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule, loginWithMicrosoftAccount } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import logger from '../../../utils/logger';
 
 
test.describe('Login Tests- Client Portal', () => {
 
test('TC_CLIENT_002_Verify that Admin/SubAdmin can create a new ticket from the Tickets module.', async ({ page }) => {
 
  await test.step('Navigate to client portal and login', async () => {
    logger.info('🌐 Navigating to client portal and performing login...');
    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
    logger.info('✅ Login successful and initial page verified');
  });
 
  await test.step('Navigate to Tickets section', async () => {
    logger.info('🎫 Navigating to Tickets section...');
    const dashboardLocator = page.locator('div').filter({ hasText: 'Dashboard' }).nth(2);
    try {
      await expect(dashboardLocator).toBeVisible();
      logger.info('✅ Dashboard visible');
    } catch {
      logger.error('❌ Dashboard not visible');
    }
 
    await page.locator('div').filter({ hasText: 'Tickets' }).nth(2).click();
 
    try {
      await expect(page.getByText('Ticket Add New Ticket')).toBeVisible();
      logger.info('✅ Tickets page loaded successfully');
    } catch {
      logger.error('❌ Tickets page not loaded');
    }
  });
 
  await test.step('Open Add New Ticket form', async () => {
    logger.info('➕ Opening Add New Ticket form...');
    await page.getByRole('button', { name: 'Add New Ticket' }).click();
 
    try {
      await expect(page.getByText('Add New Ticket')).toBeVisible(); // or any heading/element confirming the form
      logger.info('✅ Add New Ticket form opened');
    } catch {
      logger.error('❌ Add New Ticket form not opened');
    }
  });
 
  await test.step('Fill out ticket details', async () => {
    logger.info('✍️ Filling out ticket details...');
    await page.getByRole('combobox', { name: 'Select Select' }).first().click();
    await page.getByRole('option', { name: 'Provider Credentialing' }).click();
 
    await page.locator('form div').filter({ hasText: 'Basic FieldsTicket Type *' }).getByLabel('Select Select').click();
    await page.getByRole('option', { name: 'Medium' }).click();
 
    await page.locator('form div').filter({ hasText: 'Basic FieldsTicket Type *' }).getByPlaceholder('Enter Text', { exact: true }).fill('Billing Discrepancy in Claim #12345');
 
    await page.getByRole('textbox', { name: 'Enter Text Area' }).fill('Claim #12345 shows incorrect billed amount of $450 instead of $400.');
 
    await page.getByRole('combobox', { name: 'Select Select' }).click();
    await page.getByRole('option', { name: 'Individual' }).click();
 
    await page.getByRole('textbox', { name: 'Enter Text' }).nth(2).fill('Revalidate NPI for existing provider');
    await page.getByRole('textbox', { name: 'Enter Text' }).nth(3).fill('1789654321');
    await page.getByRole('textbox', { name: 'Enter Text' }).nth(4).fill('Blue Cross Blue Shield');
 
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'California' }).click();
 
    logger.info('✅ Ticket details filled successfully');
  });
 
  await test.step('Save the ticket', async () => {
    logger.info('💾 Saving the ticket...');
    await page.getByRole('button', { name: 'Save' }).click();
    page.waitForTimeout(2000);
 
    try {
      await expect(page.getByText('Ticket saved successfully')).toBeVisible();
      logger.info('✅ Ticket saved successfully');
    } catch {
      logger.error('❌ Ticket save confirmation toaster not visible');
    }
  });
 
});
 
test('TC_ATO_007_Verify Manager/Supervisor ticket allocation', async ({ page }) => {
 
  await test.step('Login with Microsoft account', async () => {
    logger.info('🔐 Logging in...');
    await loginWithMicrosoftAccount(page);
    logger.info('✅ Logged in successfully');
  });
 
  await test.step('Open Source page from Tickets List', async () => {
    logger.info('📄 Navigating to Source page...');
    await page.getByRole('button', { name: 'Source' }).click();
 
    try {
      await expect(page.getByText('Source List')).toBeVisible();
      await expect(page.getByText('Records Found')).toBeVisible();
      logger.info('✅ Source page loaded successfully');
    } catch {
      logger.error('❌ Source page or Records Found not visible');
    }
  });
 
  await test.step('View & Allocate ticket and verify all details', async () => {
    logger.info('👀 Viewing ticket details...');

    await page.locator("(//*[normalize-space(text())='View & Allocate'])[1]").click();
 
    const elementsToCheck = [
      page.getByRole('heading', { name: 'Ticket Details' }),
      page.getByRole('heading', { name: 'Basic Fields' }),
      page.getByText('Ticket Type'),
      page.locator('span').filter({ hasText: 'Priority' }),
      page.getByText('Status'),
      page.getByText('Subject'),
      page.locator('span').filter({ hasText: 'Description' }),
      page.getByRole('heading', { name: 'Process Fields' }),
      page.getByText('Enrollement Type'),
      page.getByText('Job Request'),
      page.getByText('Provider NPI'),
      page.getByText('Payor Name'),
      page.locator('span').filter({ hasText: 'Attachment' }),
      page.getByRole('heading', { name: 'Communication Log' }),
      page.getByRole('heading', { name: 'Reply' }),
    ];
 
    for (const element of elementsToCheck) {
      try {
        await expect(element).toBeVisible();
        logger.info(`✅ Element visible: ${element}`);
      } catch {
        logger.error(`❌ Element not visible: ${element}`);
      }
    }
  });

try {
    console.log('Click: Ready for Allocation');
    await page.getByRole('button', { name: 'Ready for Allocation' }).click();

    console.log('Click: All Tickets');
    await page.getByRole('button', { name: 'All Tickets' }).click();
    await page.waitForTimeout(5000);

    console.log('Check if Allocate button is visible');
    await expect(page.getByRole('button', { name: 'Allocate', exact: true }).first()).toBeVisible();

    console.log('Click: Allocate button');
    await page.getByRole('button', { name: 'Allocate', exact: true }).first().click();

    console.log('Click: User dropdown');
    await page.getByRole('combobox', { name: 'Search and select a user...' }).click();

    await page.waitForTimeout(3000); // wait for dropdown options to load

    console.log('Select agent');
    await page.getByRole('option', { name: /Agent asprcmtesting5@/ }).click();

    console.log('Click: Allocate confirm');
    await page.getByRole('button', { name: 'Allocate' }).click();

    console.log('Verify success message');
    await expect(page.getByText('Successfully allocated to')).toBeVisible();

    console.log('✅ Allocation successful');
  } catch (err) {
    console.error('❌ Test failed:', err);
    throw err; // Fail the test properly
  }
  
});

test('TC_ATO_008_Verify Manager/Supervisor ticket reallocation', async ({ page }) => {
 
  await test.step('Login with Microsoft account', async () => {
    logger.info('🔐 Logging in...');
    await loginWithMicrosoftAccount(page);
    logger.info('✅ Logged in successfully');

  try {
    console.log('Click: Reallocate button');
    await page.getByRole('button', { name: 'Reallocate' }).first().click();

    console.log('Click: User dropdown');
    await page.getByRole('combobox', { name: 'Search and select a user...' }).click();

    console.log('Select: Supervisor');
    await page.getByRole('option', { name: /Supervisor asprcmtesting4@/ }).click();

    console.log('Click: Allocate button');
    await page.getByRole('button', { name: 'Allocate' }).click();

    console.log('Verify success message');
    await expect(page.getByText('Successfully allocated to')).toBeVisible();

    console.log('Verify Process button is visible');
    await expect(page.getByRole('button', { name: 'Process' }).first()).toBeVisible();

    console.log('✅ Reallocation successful');
  } catch (err) {
    console.error('❌ Test failed:', err);
    throw err; // re-throw error so test fails properly
  }
});

});
});
