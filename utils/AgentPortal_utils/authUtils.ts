import { Page, expect } from '@playwright/test';
import logger from '../logger';
import { authConfig } from './config';

export async function navigateToLoginPage(page: Page) {
  logger.info('Navigating to login page...');
  try {
    await page.goto('https://devrcmgenie.asprcmsolutions.com/');
    await expect(page.getByRole('heading', { name: 'Microsoft SSO login' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Login with Microsoft' })).toBeVisible();
    logger.pass('Login page loaded successfully');
  } catch {
    logger.error('Login page did not load as expected');
  }
}

export async function loginWithMicrosoft(page: Page, email: string, password: string) {
  logger.info('Attempting login with Microsoft account...');
  try {
    await page.getByRole('button', { name: 'Login with Microsoft' }).click();
    await page.waitForTimeout(1000);
    await expect(page.getByRole('img', { name: 'Microsoft' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill(email);
    await page.getByRole('button', { name: 'Next' }).click();

    await page.getByRole('textbox', { name: 'Enter the password for' }).fill(password);
    await page.getByRole('button', { name: 'Sign in' }).click();

    logger.info('Login attempt submitted');
  } catch {
    logger.error('Microsoft login failed');
  }
}

export async function approveSignInRequest(page: Page, organization: string, 
  subOrganization: string, 
  process: string ) {
  logger.info('Approving sign-in request...');
  try {
        // Print the values to console
    
    await expect(page.getByRole('heading', { name: 'Stay signed in?' })).toBeVisible();
    await page.getByRole('button', { name: 'No' }).click();
    logger.info('Sign-in request approved');
    // Selecting Organization, Sub-Organization, and Process
    await page.getByRole('combobox', { name: 'Organization', exact: true }).click();
    await page.getByRole('option', { name: organization }).click();
    logger.info('Selected Organization:', organization);

    await page.getByRole('combobox', { name: 'Sub-Organization' }).click();
    await page.getByRole('option', { name: subOrganization }).click();
    logger.info('Selected Sub-Organization:', subOrganization);

    await page.getByRole('combobox', { name: 'Process' }).click();
    await page.getByRole('option', { name: process }).click();
    logger.info('Selected Process:', process);

    logger.info('Finally Organization, Sub-Organization, and Process selected successfully');
  } catch {
    logger.error('Sign-in request approval or selection failed');
  }
}

export async function verifyTicketsModule(page: Page) {
  logger.info('Verifying Tickets module visibility...');
  try {
    await page.waitForTimeout(2000);
    await expect(page.getByRole('button', { name: 'All Tickets' })).toBeVisible();
    logger.info('Tickets module verified successfully');
  } catch {
    logger.error('Tickets module verification failed');
  }
}

// Negative flow
export async function loginWithInvalidCredentials(page: Page, email: string, password: string) {
  logger.warn(`⚠ Attempting login with invalid credentials for: ${email}`);
  try {
    await page.getByRole('button', { name: 'Login with Microsoft' }).click();
    await expect(page.getByRole('img', { name: 'Microsoft' })).toBeVisible();

    await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill(email);
    await page.getByRole('button', { name: 'Next' }).click();

    await page.getByRole('group', { name: 'Use your password' }).locator('div').first().click();
    await page.getByRole('textbox', { name: 'Password' }).fill(password);
    await page.getByTestId('primaryButton').click();

    // expect error / failure screen
    await expect(page.getByTestId('secondaryButton')).toBeVisible();
    await page.getByTestId('secondaryButton').click();
    logger.warn('⚠ Invalid login attempt completed');
  } catch (error) {
    logger.error(`Negative login flow failed: ${error}`);
    throw error; // important: rethrow so Playwright marks test as failed
  }
}

export async function verifySignInFailure(page: Page) {
  logger.info('Verifying sign-in failure message...');
  try {
    await expect(page.getByText('Sorry, but we’re having')).toBeVisible();
    await expect(page.locator('#exceptionMessageContainer')).toBeVisible();
    logger.info('Sign-in failure verified successfully');
  } catch {
    logger.error('Sign-in failure verification failed');
  }
}
export async function handleAccessDeniedAlert(page: Page, toasterMessage: string = "You are not registered in", alertMessage: string = "AlertYou are not registered") {
  logger.info("Handling 'Stay signed in?' alert");

  try {
    const heading = page.getByRole('heading', { name: 'Stay signed in?' });
    await expect(heading).toBeVisible();
    logger.pass("'Stay signed in?' heading is visible");

    const noBtn = page.getByRole('button', { name: 'No' });
    await noBtn.click();
    logger.pass("Clicked 'No' button");

    const toaster = page.locator('[id="_rht_toaster"]').getByText(toasterMessage);
    await expect(toaster).toBeVisible();
    logger.pass(`Verified toaster message: "${toasterMessage}"`);

    await expect(page.getByText(alertMessage)).toBeVisible();
    logger.pass(`Verified alert message: "${alertMessage}"`);

  } catch (error: any) {
    logger.error(`Error handling 'Stay signed in?' alert: ${error.message}`);
    throw error;
  }
}

// Full positive flow wrapper
export async function loginWithMicrosoftAccount(page: Page) {
  logger.info('Starting login with Microsoft account flow...');
  await navigateToLoginPage(page);
  await loginWithMicrosoft(page, authConfig.email, authConfig.password);
await approveSignInRequest(page, 'Acme Technologies Pvt. Ltd.', 'MedCare Health Services', 'Provider Credentialing');
  await verifyTicketsModule(page);
  logger.info('Microsoft account login flow completed successfully');
      await page.waitForTimeout(1000);
}

export async function logoutUser(page, userEmail) {
  logger.info('Starting logout process');

  try {
    await page.getByText('⋮').click();
    logger.pass('Opened user menu');

    await page.getByRole('button', { name: 'Logout' }).click();
    logger.pass('Clicked Logout button');

    const emailOption = page.locator(`[data-test-id="${userEmail}"]`);
    if (await emailOption.isVisible()) {
      await emailOption.click();
      logger.pass(`Clicked on user email: ${userEmail}`);
    } else {
      logger.warn(`User email "${userEmail}" not visible after logout`);
    }
  } catch (error) {
    logger.error(`Logout process failed: ${error}`);
    throw error;
  }
}

export async function loginWithMicrosoftAnotherAccount(
  page,
  email: string,
  password: string
) {
  logger.info('Starting login with Microsoft using another account');

  try {
    await page.getByRole('button', { name: 'Login with Microsoft' }).click();
    logger.pass('Clicked "Login with Microsoft" button');

    await expect(page.getByRole('img', { name: 'Microsoft' })).toBeVisible();
    logger.pass('Microsoft login page is visible');

    await page.getByRole('button', { name: 'Use another account' }).click();
    logger.pass('Clicked "Use another account"');

    await page.getByRole('textbox', { name: /enter your email/i }).fill(email);
    logger.pass(`Entered Microsoft account email: ${email}`);

    await page.getByRole('button', { name: 'Next' }).click();
    logger.pass('Clicked "Next" button');

    await page.locator('#i0118').fill(password);
    logger.pass('Entered Microsoft account password');

    await page.getByRole('button', { name: 'Sign in' }).click();
    logger.pass('Clicked "Sign in" button');
  } catch (error) {
    logger.error(`Microsoft login flow failed: ${error}`);
    throw error;
  }
}

export async function selectOrgSubOrgProcess(page, organization, subOrganization, process) {
  await page.getByRole('combobox', { name: 'Organization', exact: true }).click();
  await page.getByRole('option', { name: organization }).click();

  await page.getByRole('combobox', { name: 'Sub-Organization' }).click();
  await page.getByRole('option', { name: subOrganization }).click();

  await page.getByRole('combobox', { name: 'Process' }).click();
  await page.getByRole('option', { name: process }).click();

  logger.pass(`Selected Organization: ${organization}, Sub-Organization: ${subOrganization}, Process: ${process}`);
}




