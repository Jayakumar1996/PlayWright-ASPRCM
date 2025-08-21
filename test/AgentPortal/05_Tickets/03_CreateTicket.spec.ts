import { test, expect } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule, loginWithMicrosoftAccount } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';


test.describe('Login Tests- Client Portal', () => {

  test('01_Create tickets from the client portal and verify ', async ({ page }) => {
    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');

    await expect(page.locator('div').filter({ hasText: 'Dashboard' }).nth(2)).toBeVisible();
    await page.locator('div').filter({ hasText: 'Tickets' }).nth(2).click();
    await expect(page.getByText('Ticket Add New Ticket')).toBeVisible();
    await page.getByRole('button', { name: 'Add New Ticket' }).click();
    await page.getByRole('combobox', { name: 'Select Select' }).first().click();
    await page.getByRole('option', { name: 'Provider Credentialing' }).click();
    await page.locator('form div').filter({ hasText: 'Basic FieldsTicket Type *' }).getByLabel('Select Select').click();
    await page.getByRole('option', { name: 'Medium' }).click();
    await page.locator('form div').filter({ hasText: 'Basic FieldsTicket Type *' }).getByPlaceholder('Enter Text', { exact: true }).click();
    await page.locator('form div').filter({ hasText: 'Basic FieldsTicket Type *' }).getByPlaceholder('Enter Text', { exact: true }).fill('Billing Discrepancy in Claim #12345');
    await page.getByRole('textbox', { name: 'Enter Text Area' }).click();
    await page.getByRole('textbox', { name: 'Enter Text Area' }).fill('Claim #12345 shows incorrect billed amount of $450 instead of $400.');
    await page.getByRole('combobox', { name: 'Select Select' }).click();
    await page.getByRole('option', { name: 'Individual' }).click();
    await page.getByRole('textbox', { name: 'Enter Text' }).nth(2).fill('Revalidate NPI for existing provider');
    await page.getByRole('textbox', { name: 'Enter Text' }).nth(3).fill('1789654321');
    await page.getByRole('textbox', { name: 'Enter Text' }).nth(4).fill('Blue Cross Blue Shield');
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: 'California' }).click();
    await page.getByRole('button', { name: 'Save' }).click();
  });

  test('02_Source', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      await loginWithMicrosoftAccount(page);
    });

    await expect(page.getByText('Tickets List')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Source' })).toBeVisible();
    await page.getByRole('button', { name: 'Source' }).click();
    await expect(page.getByText('Source List')).toBeVisible();
    await expect(page.getByText('Records Found')).toBeVisible();
    await page.waitForTimeout(2000);
    await page.locator("(//*[normalize-space(text())='View & Allocate'])[1]").click();
    await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Basic Fields' })).toBeVisible();
    await expect(page.getByText('Ticket Type')).toBeVisible();
    await expect(page.locator('span').filter({ hasText: 'Priority' })).toBeVisible();
    await expect(page.getByText('Status')).toBeVisible();
    await expect(page.getByText('Subject')).toBeVisible();
    await expect(page.locator('span').filter({ hasText: 'Description' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Process Fields' })).toBeVisible();
    await expect(page.getByText('Enrollement Type')).toBeVisible();
    await expect(page.getByText('Job Request')).toBeVisible();
    await expect(page.getByText('Provider NPI')).toBeVisible();
    await expect(page.getByText('Payor Name')).toBeVisible();
    await page.locator("//*[contains(normalize-space(.), 'State')]");
    await expect(page.locator('span').filter({ hasText: 'Attachment' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Communication Log' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Reply' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Type here something....' }).click();
    await page.getByRole('textbox', { name: 'Type here something....' }).fill('Hello');
    await expect(page.getByRole('button', { name: 'Send' })).toBeVisible();
    await page.getByRole('button', { name: 'Send' }).click();
    await page.waitForTimeout(3000);
    await expect(page.getByText('TICKET Sent Successfully')).toBeVisible();
    await expect(page.getByText('Hello')).toBeVisible();
    await expect(page.getByRole('button', { name: 'Ready for Allocation' })).toBeVisible();
    // await page.getByRole('button', { name: 'Ready for Allocation' }).click();
  })

  test('03_Verify created tickets displayed on the agent portal', async ({ page }) => {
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
    await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();

    //To verify ticket is ready to allocation.
    await page.getByRole('button', { name: 'Source' }).click();
    await page.waitForTimeout(5000);
    await page.locator('td:nth-child(8)').first().click();
    await expect(page.getByRole('button', { name: 'Ready for Allocation' })).toBeVisible();
    await page.getByRole('button', { name: 'Ready for Allocation' }).click();
    await page.waitForTimeout(1000);
    await expect(page.getByText('Allocated Successfully')).toBeVisible();
    await page.waitForTimeout(9000);
    await page.getByRole('button', { name: 'All Tickets' }).click();
    await expect(page.getByText('Tickets List')).toBeVisible();
    await page.locator("(//button[@title='Allocate'][normalize-space()='Allocate'])[1]").click();
    await page.waitForTimeout(3000);
    await expect(page.getByText('Agents Allocation')).toBeVisible();
    await page.getByRole('button', { name: 'Cancel' }).click();
    await expect(page.getByText('Tickets List')).toBeVisible();


  });

  test('04_To verify the message are sent to the client.', async ({ page }) => {

    await navigateToLoginPage(page);
    await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    await approveSignInRequest(page);
    await verifyTicketsModule(page);
    await page.waitForTimeout(3000);

    //To verify the message are sent to the client.
    await page.getByRole('button', { name: 'Source' }).click();
    await page.waitForTimeout(3000);
    await page.locator("(//button[contains(text(),'View')])[1]").click();
    await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
    await page.getByRole('textbox', { name: 'Type here something....' }).click();
    await page.getByRole('textbox', { name: 'Type here something....' }).fill('Terminate provider from Blue Cross network');
    await page.getByRole('textbox', { name: 'Type here something....' }).press('ControlOrMeta+a');
    await page.getByRole('textbox', { name: 'Type here something....' }).fill('Ready for Allocation by Supervisor');
    await page.getByRole('button', { name: 'Send' }).click();
    await expect(page.getByText('TICKET Sent Successfully')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Communication Log' })).toBeVisible();
    await page.getByRole('button', { name: 'Source' }).click();
    await page.waitForTimeout(3000);
    await expect(page.getByText('Source List')).toBeVisible();

  });

  test('05_To verify Notification', async ({ page }) => {

    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
    await page.waitForTimeout(3000);

    // Verify the notification
    await page.locator('span').first().click();
    await page.locator('.MuiAvatar-root').first().click();
    await page.waitForTimeout(3000);
    await expect(page.getByText('Claim #12345 shows incorrect')).toBeVisible();
    await page.locator('div').filter({ hasText: 'Tickets' }).nth(2).click();
    await expect(page.getByText('Ticket Add New Ticket')).toBeVisible();

  });

});