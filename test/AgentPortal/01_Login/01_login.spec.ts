import { test, expect } from '@playwright/test';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import {
  navigateToLoginPage,
  loginWithMicrosoft,
  approveSignInRequest,
  verifyTicketsModule,
  loginWithInvalidCredentials,
  verifySignInFailure
} from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test.describe('Login Tests', () => {

  // Positive Test Case
  test('Verify successful login with registered Microsoft account', async ({ page }) => {
    logger.info("🔹 Starting Positive Login Test");

    await navigateToLoginPage(page);
    logger.info("✅ Navigated to login page");

    await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    logger.info("✅ Microsoft credentials submitted");

    await approveSignInRequest(page);
    logger.info("✅ Sign-in request approved");

    // Condition check after login
    await page.waitForTimeout(3000)
    if (await page.getByText('All Tickets').isVisible()) {
      logger.info("🎉 Login successful, Tickets module visible!");
    } else {
      logger.info("❌ Login failed, Tickets module not visible!");
    }

    await verifyTicketsModule(page);
    logger.info("✅ Tickets module verified");
  });

  // Negative Test Case
  test('Ensure login with an unregistered Microsoft domain email shows an error message and access is denied.', async ({ page }) => {
    logger.info("🔹 Starting Negative Login Test");

    await navigateToLoginPage(page);
    logger.info("✅ Navigated to login page");

    await loginWithInvalidCredentials(page);
    logger.info("✅ Attempted login with invalid credentials");

    // Condition check for error
    await page.waitForTimeout(5000)
    try {
      await expect(page.getByText("That Microsoft account doesn’t exist.")).toBeVisible({ timeout: 5000 });
      logger.info("🎉 Correct error displayed for invalid login");

    } catch {
      try {
        await expect(page.getByText("Access Denied")).toBeVisible({ timeout: 5000 });
        logger.info("⚠️ Access denied message displayed");
      } catch {
        logger.info("❌ Unexpected behavior: No proper error shown!");
      }
    }

    await verifySignInFailure(page);
    logger.info("✅ Sign-in failure verified");
  });

});
