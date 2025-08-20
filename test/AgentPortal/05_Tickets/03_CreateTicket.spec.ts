import { test, expect } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';


test.describe('Login Tests- Client Portal', () => {

test('Create tickets form the client portal and verify ', async ({ page }) => {
  await page.goto(clientBaseURL);
  await verifyInitialPageElements(page);
  await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
  await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS' );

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
  await page.waitForTimeout(5000);
  await page.locator("(//button[@class='p-1 text-blue-600 hover:text-blue-800'])[1]").click();
  await expect(page.getByRole('heading', { name: 'Communication Log' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Type here something....' }).click();
  await page.getByRole('textbox', { name: 'Type here something....' }).fill('Test message from client');
  await page.getByRole('combobox', { name: 'Medium' }).click();
  await page.getByRole('option', { name: 'Medium' }).click();
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByText('jk@yopmail.com')).toBeVisible();
  await page.locator('div').filter({ hasText: 'Tickets' }).nth(2).click();
});

  test('Verify created tickets displayed on the agent portal', async ({ page }) => {
    await navigateToLoginPage(page);
    await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    await approveSignInRequest(page);
    await verifyTicketsModule(page);
    await page.waitForTimeout(5000);

// Verify the notification
  await page.getByRole('button').filter({ hasText: /^$/ }).first().click();
  await expect(page.locator("(//p[normalize-space()='Test message freom client'])[1]")).toBeVisible();
  await page.locator("(//p[normalize-space()='Test message freom client'])[1]").click();
  // await page.getByText('JATest message freom client4').click();
  await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
  await page.getByRole('button', { name: 'Source' }).click();
  await expect(page.locator('td:nth-child(7) > .p-2').first()).toBeVisible();

  //To verify the client message.
  await page.getByRole('button', { name: 'Source' }).click();
   await page.waitForTimeout(5000);
  await page.locator("(//button[contains(text(),'View')])[1]").first().click();
  await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
  await page.getByRole('textbox', { name: 'Type here something....' }).click();
  await page.getByRole('textbox', { name: 'Type here something....' }).fill('Terminate provider from Blue Cross network');
  await page.getByRole('textbox', { name: 'Type here something....' }).press('ControlOrMeta+a');
  await page.getByRole('textbox', { name: 'Type here something....' }).fill('Ready for Allocation by Supervisor');
  await page.getByRole('button', { name: 'Send' }).click();
  await expect(page.getByText('TICKET Sent Successfully')).toBeVisible();
  await page.locator('div').filter({ hasText: 'Tickets' }).nth(2).click();
  await page.getByRole('button', { name: 'Source' }).click();
  await expect(page.getByText('Source List')).toBeVisible();
  });

});