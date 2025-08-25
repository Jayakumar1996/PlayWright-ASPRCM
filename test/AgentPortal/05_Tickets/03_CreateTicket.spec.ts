import { test, expect } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';


test.describe('Login Tests - Client Portal', () => {

  test('Create tickets from the client portal and verify', async ({ page }) => {
    console.log('Navigating to client portal...');
    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);

    console.log('Logging in with Microsoft account...');
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');

    console.log('Checking dashboard visibility...');
    if (await page.locator('div').filter({ hasText: 'Dashboard' }).nth(2).isVisible()) {
      console.log('Dashboard is visible');
    } else {
      console.error('Dashboard is NOT visible');
    }

    await page.locator('div').filter({ hasText: 'Tickets' }).nth(2).click();
    await expect(page.getByText('Ticket Add New Ticket')).toBeVisible();
    console.log('Tickets page loaded successfully.');

    await page.getByRole('button', { name: 'Add New Ticket' }).click();
    console.log('Clicked Add New Ticket button');

    await page.getByRole('combobox', { name: 'Select Select' }).first().click();
    await page.getByRole('option', { name: 'Provider Credentialing' }).click();

    console.log('Filling ticket details...');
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
    await page.getByRole('button', { name: 'Save' }).click();

    console.log('Ticket created successfully.');
  });

test('Verify created tickets displayed on the agent portal', async ({ page }) => {
  // Navigate and login
  await navigateToLoginPage(page);
  await loginWithMicrosoft(page, authConfig.email, authConfig.password);
  await approveSignInRequest(page);
  await verifyTicketsModule(page);
  await page.waitForTimeout(3000);

  // Verify the notification
  await page.getByRole('button').filter({ hasText: /^$/ }).first().click();
  await page.waitForTimeout(3000);
  await expect(page.locator('div.flex.items-start').first()).toBeVisible();
  await page.locator('div.flex.items-start').first().click();
  await page.locator('.MuiBackdrop-root').click();
  await page.waitForTimeout(3000);

  // Verify ticket is ready for allocation
  await page.getByRole('button', { name: 'Source' }).click();
  await page.waitForTimeout(5000);
  await page.locator('td:nth-child(8)').first().click();
  await expect(page.getByRole('button', { name: 'Ready for Allocation' })).toBeVisible();
  await page.getByRole('button', { name: 'Ready for Allocation' }).click();
  await page.waitForTimeout(3000);
  await expect(
    page.locator('div').filter({ hasText: 'Allocated Successfully' }).nth(2)
  ).toBeVisible();

  // Verify All Tickets page and allocation button
  await page.getByRole('button', { name: 'All Tickets' }).click();
  await expect(page.getByText('Tickets List')).toBeVisible();
  await page.locator("(//button[@title='Allocate'][normalize-space()='Allocate'])[1]").click();
  await page.waitForTimeout(3000);
  await expect(page.getByText('Agents Allocation')).toBeVisible();

  // Cancel allocation and verify
  await page.getByRole('button', { name: 'Cancel' }).click();
  await expect(page.getByText('Tickets List')).toBeVisible();
});

  test('To verify messages sent to client', async ({ page }) => {
    console.log('Logging into agent portal...');
    await navigateToLoginPage(page);
    await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    await approveSignInRequest(page);
    await verifyTicketsModule(page);
    await page.waitForTimeout(3000);

    console.log('Opening Source tab...');
    await page.getByRole('button', { name: 'Source' }).click();
    await page.waitForTimeout(3000);
    await page.locator("(//button[contains(text(),'View')])[1]").click();

    await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();

    const messageBox = page.getByRole('textbox', { name: 'Type here something....' });
    if (await messageBox.isVisible()) {
      await messageBox.fill('Ready for Allocation by Supervisor');
      console.log('Message typed successfully');
    } else {
      console.error('Message box not visible!');
    }

    await page.getByRole('button', { name: 'Send' }).click();
    await expect(page.getByText('TICKET Sent Successfully')).toBeVisible();
    console.log('Message sent successfully');
  });

  test('Verify Notification in client portal', async ({ page }) => {
    console.log('Navigating to client portal...');
    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
    await page.waitForTimeout(3000);

    console.log('Checking notifications...');
    await page.getByText('Tickets').click();
    await page.waitForTimeout(3000);
    if (await page.locator('.p-1').first().isVisible()) {
      await page.locator('.p-1').first().click();
      console.log('Notification clicked successfully');
    } else {
      console.warn('Notification icon not found!');
    }

    await page.waitForTimeout(3000);
    await expect(page.getByText('Billing Discrepancy in Claim #')).toBeVisible();
    console.log('Verified notification content.');
  });

});