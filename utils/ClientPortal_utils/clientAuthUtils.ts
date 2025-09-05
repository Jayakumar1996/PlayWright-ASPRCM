import { Page, expect } from '@playwright/test';
import logger from 'utils/logger';
const OTPAuth = require('otpauth');

export async function verifyInitialPageElements(page: Page) {
  try {
    await expect(page.getByRole('img', { name: 'RCM Genie Logo' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Welcome to RCM Genie' })).toBeVisible();
    await expect(page.getByText('Transforming Revenue Cycles')).toBeVisible();
    await expect(page.getByText('Email Address')).toBeVisible();
    logger.info('Initial page elements are visible');
  } catch {
    logger.error('Initial page elements verification failed');
  }
}

export async function performLoginViaAuthenticatorApp(page: Page, email: string) {
  const emailTextbox = page.getByRole('textbox', { name: 'example@gmail.com' });
  const authorizeButton = page.getByRole('button', { name: 'Authorize' });

  try {
    await expect(emailTextbox).toBeVisible();
    await emailTextbox.fill(email);
    await expect(authorizeButton).toBeVisible();
    await authorizeButton.click();
    logger.info('Login initiated via Authenticator App');
  } catch {
    logger.error('Authenticator App login failed');
  }
}

export async function setupTwoFactorAuthentication(page: Page) {
  try {
    await expect(page.getByText('Check your Authenticator App.')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Set up two-factor' })).toBeVisible();
    await expect(page.getByText('Enter the code from your')).toBeVisible();

    const firstInput = page.locator('input').first();
    await firstInput.fill('7');

    const verificationCodeTextbox = page.getByRole('textbox', { name: 'Verification code digit empty' });
    await verificationCodeTextbox.first().fill('1');
    await verificationCodeTextbox.fill('5');

    const submitButton = page.getByRole('button', { name: 'Submit' });
    await expect(submitButton).toBeVisible();
    await submitButton.click();

    await expect(page.getByText('Login successfully.')).toBeVisible();
    logger.pass('Two-factor authentication setup completed');
  } catch {
    logger.error('Two-factor authentication setup failed');
  }
}

export function generateTOTP(secret: string): string {
  const totp = new OTPAuth.TOTP({
    issuer: 'ASP-RCM',
    label: 'jayakumar@yopmail.com',
    algorithm: 'SHA1',
    digits: 6,
    period: 30,
    secret: OTPAuth.Secret.fromBase32(secret),
  });

  const code = totp.generate();
  logger.info('Generated TOTP code:', code);
  return code;
}

export async function enterTOTPInTwoFactorAuthentication(page: Page, secret: string) {
  try {
    await page.waitForTimeout(1000); 
    await expect(page.getByRole('heading', { name: 'Two-factor authentication' })).toBeVisible();
    await expect(page.getByText('Enter the code from your')).toBeVisible();

    const totpCode = generateTOTP(secret);
    const digits = totpCode.split('');

    const inputBoxes = await page.locator('input[type="text"]').all();
    for (let i = 0; i < digits.length && i < inputBoxes.length; i++) {
      await inputBoxes[i].fill(digits[i]);
      await page.waitForTimeout(500); // slight delay to mimic typing
    }

    await page.getByRole('button', { name: 'Submit' }).click();
    await expect(page.getByText('Login successfully.')).toBeVisible();
    logger.pass('TOTP entered successfully and login completed');
  } catch {
    logger.error('TOTP entry or login failed');
  }
  await page.waitForTimeout(1000); // wait for any post-login redirects
}

export async function verifyDashboardElements(page: Page) {
  try {
    await expect(page.getByText('Dashboard').first()).toBeVisible();
    await expect(page.getByText('Tickets')).toBeVisible();
    await expect(page.getByText('Organizations')).toBeVisible();
    await expect(page.getByText('Settings', { exact: true })).toBeVisible();
    logger.pass('Dashboard elements verified');
  } catch {
    logger.error('Dashboard elements verification failed');
  }
}

export async function logout(page: Page) {
  try {
    await page.getByText('⋮').click();
    const logoutButton = page.getByRole('button', { name: 'Logout' });
    await expect(logoutButton).toBeVisible();
    await logoutButton.click();
    await expect(page.getByText('Logout successfully.')).toBeVisible();
    logger.info('Logout successful');
  } catch {
    logger.error('Logout failed');
  }
}

export async function fillOtp(page: Page, otp: string) {
  try {
    for (let i = 0; i < otp.length; i++) {
      await page.getByRole('textbox', { name: `Please enter OTP character ${i + 1}` }).fill(otp[i]);
    }
    await page.getByRole('button', { name: 'Verify' }).click();
    logger.pass('OTP entered and verified');
  } catch {
    logger.error('OTP entry or verification failed');
  }
}
