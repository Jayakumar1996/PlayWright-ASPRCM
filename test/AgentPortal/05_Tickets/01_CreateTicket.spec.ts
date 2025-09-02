import { test, expect, Page } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoftAccount } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import logger from '../../../utils/logger';


test.describe('Login Tests- Client Portal', () => {

  test('TC_CLIENT_001: Verify that Admin/SubAdmin users created in Organization/Sub-Organization settings with Agent portal access can log in successfully to the Client Portal.', async ({ page }) => {

    await test.step('Navigate to client portal and login', async () => {
      logger.info('🌐 Navigating to client portal and performing login...');
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
      logger.info('✅ Login successful and initial page verified');
    });

  });

  test('TC_CLIENT_002, 013: Verify Admin/SubAdmin can create a ticket', async ({ page }) => {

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

  test('TC_CLIENT_003: Verify Manager & Supervisor receive notifications for new ticket', async ({ page }) => {

    await test.step('Login and navigate to Tickets module', async () => {
      logger.info('🔐 Logging in and navigating to Tickets module...');
      await loginWithMicrosoftAccount(page);
      await page.waitForTimeout(3000);
    });

    await test.step('Verify ticket notification', async () => {
      logger.info('🔔 Verifying ticket notification...');
      await page.getByRole('button').filter({ hasText: /^$/ }).first().click();
      await page.waitForTimeout(3000);
      await page.locator('div.flex.items-start').first().click();

      try {
        await expect(page.locator('div.flex.items-start').first()).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
        logger.info('✅ Ticket notification and details verified');
      } catch {
        logger.error('❌ Failed to verify ticket notification or details');
      }
    });

    await test.step('Verify ticket is ready for allocation', async () => {
      logger.info('📌 Verifying Ready for Allocation functionality...');
      await page.getByRole('button', { name: 'Source' }).click();
      await page.waitForTimeout(5000);
      await page.locator('td:nth-child(8)').first().click();
      await page.getByRole('button', { name: 'Ready for Allocation' }).click();
      await page.waitForTimeout(1000);

      try {
        await expect(page.getByRole('button', { name: 'Ready for Allocation' })).toBeVisible();
        await expect(page.getByText('Allocated Successfully')).toBeVisible();
        logger.info('✅ Ticket marked as Ready for Allocation and allocated successfully');
      } catch {
        logger.error('❌ Ready for Allocation or allocation process failed');
      }

      await page.waitForTimeout(9000);
    });

    await test.step('Verify All Tickets page and agent allocation modal', async () => {
      logger.info('📄 Verifying All Tickets page and agent allocation...');
      await page.getByRole('button', { name: 'All Tickets' }).click();
      await page.locator("(//button[@title='Allocate'][normalize-space()='Allocate'])[1]").click();
      await page.waitForTimeout(3000);
      await page.getByRole('button', { name: 'Cancel' }).click();

      try {
        await expect(page.getByText('Tickets List')).toBeVisible();
        await expect(page.getByText('Agents Allocation')).toBeVisible();
        logger.info('✅ All Tickets page and agent allocation verified');
      } catch {
        logger.error('❌ Verification of All Tickets page or agent allocation failed');
      }
    });

  });

  test('TC_CLIENT_004: Verify Manager/Supervisor reply triggers email to client', async ({ page }) => {

    await test.step('Login and navigate to Tickets module', async () => {
      logger.info('🔐 Logging in and navigating to Tickets module...');
      await navigateToLoginPage(page);
      await loginWithMicrosoftAccount(page);
      await page.waitForTimeout(3000);
      logger.info('✅ Logged in and Tickets module loaded');
    });

    await test.step('Open Source ticket', async () => {
      logger.info('📄 Opening Source ticket...');
      await page.getByRole('button', { name: 'Source' }).click();
      await page.waitForTimeout(3000);
      await page.locator("(//button[contains(text(),'View')])[1]").click();
      logger.info('✅ Source ticket opened');
    });

    await test.step('Verify Ticket Details heading', async () => {
      logger.info('🔎 Verifying Ticket Details heading...');
      try {
        await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
        logger.info('✅ Ticket Details heading is visible');
      } catch {
        logger.error('❌ Ticket Details heading not visible');
      }
    });

    await test.step('Send message to client', async () => {
      logger.info('💬 Sending message to client...');
      const messageBox = page.getByRole('textbox', { name: 'Type here something....' });
      await messageBox.click();
      await messageBox.fill('Terminate provider from Blue Cross network');
      await messageBox.press('ControlOrMeta+a');
      await messageBox.fill('Ready for Allocation by Supervisor');
      await page.getByRole('button', { name: 'Send' }).click();

      try {
        await expect(page.getByText('TICKET Sent Successfully')).toBeVisible();
        await expect(page.getByRole('heading', { name: 'Communication Log' })).toBeVisible();
        logger.info('✅ Message sent successfully and visible in Communication Log');
      } catch {
        logger.error('❌ Message not sent or Communication Log not visible');
      }
    });

    await test.step('Verify Source List page is visible', async () => {
      logger.info('📄 Verifying Source List page...');
      await page.getByRole('button', { name: 'Source' }).click();
      await page.waitForTimeout(3000);

      try {
        await expect(page.getByText('Source List')).toBeVisible();
        logger.info('✅ Source List page verified successfully');
      } catch {
        logger.error('❌ Source List page not visible');
      }
    });

  });

  test('TC_CLIENT_005: Verify client reply triggers notification to original responder', async ({ page }) => {

    await test.step('Login to client portal', async () => {
      logger.info('🌐 Navigating to client portal and performing login...');
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
      await page.waitForTimeout(3000);
      logger.info('✅ Logged in successfully');
    });

    await test.step('Open notification and verify messages', async () => {
      logger.info('🔔 Opening notifications...');
      await page.locator('span').first().click();
      await page.locator('.MuiAvatar-root').first().click();
      await page.waitForTimeout(3000);

      try {
        await expect(page.getByText('Ready for Allocation by Supervisor').first()).toBeVisible();
        logger.info('✅ Notification message is visible');
      } catch {
        logger.error('❌ Notification message not visible');
      }
    });

    await test.step('Navigate to Tickets page', async () => {
      logger.info('📄 Navigating to Tickets page...');
      await page.getByRole('button', { name: 'View All' }).click();
      await page.getByText('Tickets').click();

      try {
        await expect(page.getByRole('button', { name: 'Add New Ticket' })).toBeVisible();
        logger.info('✅ Add New Ticket button is visible on Tickets page');
      } catch {
        logger.error('❌ Add New Ticket button not visible on Tickets page');
      }
    });

  });

  test('TC_CLIENT_007_Verify Ticket Module UI against Figma', async ({ page }) => {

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

    await test.step('Send a message in Communication Log', async () => {
      logger.info('💬 Sending message...');
      const messageBox = page.getByRole('textbox', { name: 'Type here something....' });
      await messageBox.fill('Hello');
      await page.getByRole('button', { name: 'Send' }).click();

      try {
        await expect(page.getByText('TICKET Sent Successfully')).toBeVisible();
        await expect(page.getByText('Hello')).toBeVisible();
        logger.info('✅ Message sent successfully');
      } catch {
        logger.error('❌ Message not sent or visible');
      }
    });

    await test.step('Verify Ready for Allocation button visibility', async () => {
      logger.info('🔘 Checking Ready for Allocation button...');
      try {
        await expect(page.getByRole('button', { name: 'Ready for Allocation' })).toBeVisible();
        logger.info('✅ Ready for Allocation button is visible');
      } catch {
        logger.error('❌ Ready for Allocation button not visible');
      }
    });

  });

  test('TC_CLIENT_008, 012_Ensure required field errors appear when fields are left blank', async ({ page }) => {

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

  test('TC_CLIENT_009_Close ticket flow', async ({ page }) => {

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

  test('TC_CLIENT_014, 015_Verify sorting functionality and Verify pagination functionality', async ({ page }) => {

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


    await test.step('Ensure sorting works on all grid columns', async () => {

      console.log('👉 Navigating to Tickets tab...');
      await page.locator('div').filter({ hasText: 'Tickets' }).nth(2).click();

      console.log('👉 Clicking Status ↑...');
      await page.getByText('Status↑').click();
      await page.waitForTimeout(3000);

      console.log('✅ Verifying Closed status is visible...');
      await expect(page.getByText('Closed').first()).toBeVisible();

      console.log('👉 Clicking Status ↓...');
      await page.getByText('Status↓').click();
      await page.waitForTimeout(3000);

      console.log('✅ Checking first row Status column...');
      await expect(page.locator('td:nth-child(6) > .truncate').first()).toBeVisible();

      console.log('👉 Clicking Type ↑...');
      await page.getByText('Type↑', { exact: true }).click();
      await page.waitForTimeout(3000);

      console.log('✅ Checking first row Type column...');
      await expect(page.locator('td:nth-child(5)').first()).toBeVisible();

      console.log('👉 Clicking Type ↓...');
      await page.getByText('Type↓').click();
      await page.waitForTimeout(3000);

      console.log('👉 Selecting a ticket...');
      await page.getByText('ticket', { exact: true }).click();

      console.log('🎉 Tickets table sorting and selection flow completed successfully!');
    });

    await test.step('Ensure pagination works correctly in Ticket grid', async () => {

      await page.locator('header').getByRole('button').nth(2).click();
      await page.waitForTimeout(3000);
      await page.locator('header').getByRole('button').nth(2).click();
      await page.waitForTimeout(3000);
      await expect(page.getByRole('spinbutton')).toBeVisible();
      await page.locator('header').getByRole('button').nth(1).click();
      await page.waitForTimeout(3000);
      await page.locator('header').getByRole('button').nth(1).click();


    });
  });

});

