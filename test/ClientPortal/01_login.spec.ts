import { test, expect } from '@playwright/test';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp,enterTOTPInTwoFactorAuthentication, verifyDashboardElements } from '../../utils/ClientPortal_utils/clientAuthUtils';
import { clientBaseURL } from 'playwright.config';


test.describe('Login Tests', () => {

test('CL_LOGIN_01: Ensures that all images, text content, input fields, and buttons on the agent login page load and display correctly across supported browsers.', async ({ page }) => {
  await page.goto(clientBaseURL);
  await verifyInitialPageElements(page);
});

test('CL_LOGIN_09: Validates that users who have enabled 2FA via the authenticator app can log in successfully in subsequent sessions.', async ({ page }) => {
  await page.goto(clientBaseURL);
  //await verifyInitialPageElements(page);
  await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
  await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS' );
  await verifyDashboardElements(page)
});

test('CL_LOGIN_02: Validates that login attempts with an unregistered email are blocked and an appropriate error message is displayed.', async ({ page }) => {
  await page.goto(clientBaseURL);
  await verifyInitialPageElements(page);
  await performLoginViaAuthenticatorApp(page, 'sm@yopmail.com');
  await expect(page.getByText('You are not registered in this application. Please contact your system administrator for access.')).toBeVisible();
});


});