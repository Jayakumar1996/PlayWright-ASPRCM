import { test } from '@playwright/test';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import {
  navigateToLoginPage,
  loginWithMicrosoft,
  approveSignInRequest,
  verifyTicketsModule,
  loginWithInvalidCredentials,
  verifySignInFailure,
  handleAccessDeniedAlert
} from 'utils/AgentPortal_utils/authUtils';

test.describe('Login Tests', () => {

  // Positive Test Case
  test('Login_TC_01 & Login_TC_04 - UI verification and successful login via Microsoft SSO account', async ({ page }) => {

    await test.step('Navigate to login page', async () => {
      await navigateToLoginPage(page);
    });

    await test.step('Login using valid Microsoft credentials', async () => {
      await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    });

    await test.step('Approve sign-in request and select organization details', async () => {
      await approveSignInRequest(page, 'Acme Technologies Pvt. Ltd.', 'MedCare Health Services', 'Provider Credentialing');
    });

    await test.step('Verify Tickets module is visible', async () => {
      await verifyTicketsModule(page);
    });

  });

  // Negative Test Case
  test('Login_TC_02 Ensure login with an unregistered Microsoft domain email shows an error message and access is denied', async ({ page }) => {

    await test.step('Navigate to login page', async () => {
      await navigateToLoginPage(page);
    });

    await test.step('Attempt login using invalid Microsoft credentials', async () => {
      await loginWithInvalidCredentials(page, 'jayakumarthiru@outlook.com', '807177@Jai');
    });

    await test.step('Verify sign-in failure message is displayed', async () => {
      await verifySignInFailure(page);
    });

  });

  test('Login_TC_03 Login attempts using an unassigned role user are blocked', async ({ page }) => {

    await test.step('Navigate to login page', async () => {
      await navigateToLoginPage(page);
    });

    await test.step('Login using valid Microsoft credentials', async () => {
      await loginWithMicrosoft(page, 'asprcmtesting10@twilightitsolutions.com', 'SmartWork@123');
    })
    await test.step("Handle Access Denied alert and verify messages", async () => {
      await handleAccessDeniedAlert(page);
    });

  });

});
