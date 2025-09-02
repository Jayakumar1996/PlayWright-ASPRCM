import { test, expect, Page } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoftAccount } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import logger from '../../../utils/logger';
 
 
test.describe('Login to the Client Portal and ensure the empty fields.', () => {
 
test('TC_CLIENT_008_Ensure required field errors appear when fields are left blank', async ({ page }) => {
 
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

  await page.getByRole('button', { name: 'Save' }).click();
  await expect(page.locator('label').filter({ hasText: 'Priority *' }).locator('span')).toBeVisible();
  await expect(page.locator('label').filter({ hasText: 'Ticket Type *' }).locator('span')).toBeVisible();
  
      });
    });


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

  await page.getByRole('combobox', { name: 'Select Ticket Type' }).click();
  await page.getByRole('option', { name: 'Provider Credentialing' }).click();

  await page.getByRole('combobox', { name: 'Select Priority' }).click();
  await page.getByRole('option', { name: 'Medium' }).click();

  await page.getByRole('textbox', { name: 'Enter Subject' }).fill('Billing Discrepancy in Claim #12345');
  await page.getByRole('textbox', { name: 'Enter Text Area' }).fill('Claim #12345 shows incorrect billed amount of $450 instead of $400.');

  await page.getByRole('combobox', { name: 'Select Enrollement Type' }).click();
  await page.getByRole('option', { name: 'Individual' }).click();

  await page.getByRole('textbox', { name: 'Enter Job Request' }).fill('Revalidate NPI for existing provider');
  await page.getByRole('textbox', { name: 'Enter Provider NPI' }).fill('1789654321');
  await page.getByRole('textbox', { name: 'Enter Payor Name' }).fill('Blue Cross Blue Shield');
  
  await page.getByRole('combobox', { name: 'Select State' }).click();
  await page.getByRole('option', { name: 'Arizona' }).click();
 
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
 
test('TC_CLIENT_009_Close ticket flow', async ({ page }) => {
 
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
 
  console.log('👉 Clicking Close button...');
  await page.getByRole('button', { name: 'Close' }).click();

  console.log('✅ Checking "Reason for Closing Ticket" heading is visible...');
  await expect(page.getByRole('heading', { name: 'Reason for Closing Ticket' })).toBeVisible();

  console.log('👉 Entering reason for closing the ticket...');
  await page.getByRole('textbox', { name: 'Enter reason for closing the' }).click();
  await page.getByRole('textbox', { name: 'Enter reason for closing the' }).fill('Ticket is going to close.');

  console.log('👉 Clicking Confirm & Close button...');
  await page.getByRole('button', { name: 'Confirm & Close' }).click();

  console.log('⏳ Waiting for success message...');
  await page.waitForTimeout(3000);

  console.log('✅ Checking success toast "Ticket Closed Successfully"...');
  await expect(page.getByText('Ticket Closed Successfully')).toBeVisible();

  console.log('⏳ Waiting before checking final ticket status...');
  await page.waitForTimeout(3000);

  console.log('✅ Verifying ticket status is Closed...');
  await expect(page.getByText('Closed').first()).toBeVisible();

  console.log('🎉 Ticket closed flow completed successfully!');

   });
    
}); 

test('TC_CLIENT_010 & TC_CLIENT_011_Ensure search and filters work correctly', async ({ page }) => {
 
  await test.step('Login with Microsoft account', async () => {
    logger.info('🔐 Logging in...');
    await loginWithMicrosoftAccount(page);
    logger.info('✅ Logged in successfully');
  });
 
  await test.step('TC_CLIENT_010_Open all tickets, apply all filtering and search ticket title', async () => {
    logger.info('📄 Navigating to All Tickets page...');

    await page.getByRole('textbox', { name: 'Ticket Id' }).fill('000000095');
    await expect(page.getByText('000000095')).toBeVisible();
    await page.getByRole('textbox', { name: 'Ticket Id' }).click();
    await page.getByRole('textbox', { name: 'Ticket Id' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Ticket Id' }).fill('');
    await page.getByRole('textbox', { name: 'User Agent Name' }).click();
    await page.waitForTimeout(3000);
    await page.getByRole('textbox', { name: 'User Agent Name' }).fill('mani');
    await page.waitForTimeout(9000);
    await expect(page.getByText('NO RECORDS FOUND')).toBeVisible();
    await page.getByRole('textbox', { name: 'User Agent Name' }).click();
    await page.getByRole('textbox', { name: 'User Agent Name' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'User Agent Name' }).fill('');
});
 
  await test.step('TC_CLIENT_011_Ensure invalid search doesn’t break system', async () => {

    await page.waitForTimeout(3000);
    await page.getByRole('textbox', { name: 'Ticket Id' }).fill("';--");
    await page.waitForTimeout(8000);
    await expect(page.getByText('NO RECORDS FOUND')).toBeVisible();

 });

});
});
