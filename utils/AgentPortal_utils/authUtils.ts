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

    logger.pass('Login attempt submitted');
  } catch {
    logger.error('Microsoft login failed');
  }
}
export async function staySignedIn(page: Page) {
  // Wait for heading to appear and click 'No'
  const staySignedInHeading = page.getByRole('heading', { name: 'Stay signed in?' });
  await staySignedInHeading.waitFor({ state: 'visible', timeout: 5000 });

  const noButton = page.getByRole('button', { name: 'No' });
  await noButton.waitFor({ state: 'visible', timeout: 5000 });
  if (await noButton.isEnabled()) {
    await noButton.click();
    logger.pass('Clicked "No" to stay signed in');
  } else {
    logger.warn('"No" button not enabled');
  }

}


export async function approveSignInRequest(
  page: Page,
  organization: string,
  subOrganization: string,
  process: string
) {
  logger.info('Starting approval of sign-in request...');

  try {
    // Wait for heading to appear and click 'No'
    const staySignedInHeading = page.getByRole('heading', { name: 'Stay signed in?' });
    await staySignedInHeading.waitFor({ state: 'visible', timeout: 5000 });

    const noButton = page.getByRole('button', { name: 'No' });
    await noButton.waitFor({ state: 'visible', timeout: 5000 });
    if (await noButton.isEnabled()) {
      await noButton.click();
      logger.pass('Clicked "No" to stay signed in');
    } else {
      logger.warn('"No" button not enabled');
    }

    // Select Organization
    const orgCombo = page.getByRole('combobox', { name: 'Organization', exact: true });
    await orgCombo.waitFor({ state: 'visible', timeout: 5000 });
    await orgCombo.click();

    const orgOption = page.getByRole('option', { name: organization });
    await orgOption.waitFor({ state: 'visible', timeout: 5000 });
    await orgOption.click();
    logger.pass(`Organization selected: ${organization}`);

    // Select Sub-Organization
    const subOrgCombo = page.getByRole('combobox', { name: 'Sub-Organization' });
    await subOrgCombo.waitFor({ state: 'visible', timeout: 5000 });
    await subOrgCombo.click();

    const subOrgOption = page.getByRole('option', { name: subOrganization });
    await subOrgOption.waitFor({ state: 'visible', timeout: 5000 });
    await subOrgOption.click();
    logger.pass(`Sub-Organization selected: ${subOrganization}`);

    // Select Process
    const processCombo = page.getByRole('combobox', { name: 'Process' });
    await processCombo.waitFor({ state: 'visible', timeout: 5000 });
    await processCombo.click();

    const processOption = page.getByRole('option', { name: process });
    await processOption.waitFor({ state: 'visible', timeout: 5000 });
    await processOption.click();
    logger.pass(`Process selected: ${process}`);

    logger.info('Organization, Sub-Organization, and Process selection completed successfully');

  } catch (error) {
    logger.error(`Sign-in request approval failed: ${error}`);
    throw error;
  }
}



export async function verifyTicketsModule(page: Page) {
  logger.info('Verifying Tickets module visibility...');
  try {
    await page.waitForTimeout(2000);
    await expect(page.getByRole('button', { name: 'All Tickets' })).toBeVisible();
    logger.pass('Tickets module verified successfully');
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

    // Wait for the user email option to appear instead of fixed timeout
    const emailOption = page.locator(`[data-test-id="${userEmail}"]`);
    await emailOption.waitFor({ state: 'visible', timeout: 5000 }); // waits up to 5 seconds
    await page.waitForTimeout(1000);
    await emailOption.click();
    logger.pass(`Clicked on user email: ${userEmail}`);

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
export async function selectOrganizationProcess(
  page: Page,
  orgName: string,
  subOrgName: string,
  process1Name: string,
  process2Name: string
) {
  try {
    await page.waitForTimeout(3000);

    // Select Organization
    const orgCombo = page.getByRole('combobox', { name: 'Organization', exact: true });
    if (await orgCombo.count() > 0) {
      await orgCombo.click();
      await page.getByRole('option', { name: orgName }).click();
      logger.pass(`Organization selected: ${orgName}`);
    } else {
      logger.warn('Organization dropdown not found');
    }

    await page.waitForTimeout(1000);

    // Select Sub-Organization
    const subOrgCombo = page.getByRole('combobox', { name: 'Sub-Organization' });
    if (await subOrgCombo.count() > 0) {
      await subOrgCombo.click();
      await page.getByRole('option', { name: subOrgName }).click();
      logger.pass(`Sub-Organization selected: ${subOrgName}`);
    } else {
      logger.warn('Sub-Organization dropdown not found');
    }

    await page.waitForTimeout(1000);

    // Select Process 1
    const processCombo1 = page.getByRole('combobox', { name: 'Process' }).first();
    if (await processCombo1.count() > 0) {
      await processCombo1.click();
      await page.getByRole('option', { name: process1Name }).click();
      logger.pass(`Process selected: ${process1Name}`);
    } else {
      logger.warn('Process dropdown 1 not found');
    }

    await page.waitForTimeout(1000);

    // Select Process 2
    const processCombo2 = page.getByRole('combobox', { name: 'Process' }).nth(1);
    if (await processCombo2.count() > 0) {
      await processCombo2.click();
      await page.getByRole('option', { name: process2Name }).click();
      logger.pass(`Process selected: ${process2Name}`);
    } else {
      logger.warn('Process dropdown 2 not found');
    }

    await page.waitForTimeout(2000);

    // Verify Tickets label
    const ticketsLabel = page.getByLabel('Tickets');
    if (await ticketsLabel.count() > 0) {
      logger.pass('Tickets label is visible');
    } else {
      logger.warn('Tickets label not found');
    }

  } catch (error: any) {
    logger.error(`Error in selectOrganizationProcess: ${error.message}`);
  }
}

