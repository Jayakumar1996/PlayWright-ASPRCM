// import { test } from '@playwright/test';
// import { authConfig } from '../../../utils/AgentPortal_utils/config';
// import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule, loginWithInvalidCredentials, verifySignInFailure } from 'utils/AgentPortal_utils/authUtils';


// test.describe('Login Tests', () => {

// // Positive Test Case
//   test('Verify successful login with registered Microsoft account', async ({ page }) => {
//     await navigateToLoginPage(page);
//     await loginWithMicrosoft(page, authConfig.email, authConfig.password);
//     await approveSignInRequest(page);
//     await verifyTicketsModule(page);
//   });

// // Negative Test Case
// test('Ensure login with an unregistered Microsoft domain email shows an error message and access is denied.', async ({ page }) => {
//   await navigateToLoginPage(page);
//   await loginWithInvalidCredentials(page);
//   await verifySignInFailure(page);
// });

// });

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

test.describe('Login Tests', () => {

  // Positive Test Case
  test('Verify successful login with registered Microsoft account', async ({ page }) => {
    console.log("🔹 Starting Positive Login Test");

    await navigateToLoginPage(page);
    console.log("✅ Navigated to login page");

    await loginWithMicrosoft(page, authConfig.email, authConfig.password);
    console.log("✅ Microsoft credentials submitted");

    await approveSignInRequest(page);
    console.log("✅ Sign-in request approved");

    // Condition check after login
    await page.waitForTimeout(3000)
    if (await page.getByText('All Tickets').isVisible()) {
      console.log("🎉 Login successful, Tickets module visible!");
    } else {
      console.log("❌ Login failed, Tickets module not visible!");
    }

    await verifyTicketsModule(page);
    console.log("✅ Tickets module verified");
  });

  // Negative Test Case
  test('Ensure login with an unregistered Microsoft domain email shows an error message and access is denied.', async ({ page }) => {
    console.log("🔹 Starting Negative Login Test");

    await navigateToLoginPage(page);
    console.log("✅ Navigated to login page");

    await loginWithInvalidCredentials(page);
    console.log("✅ Attempted login with invalid credentials");

    // Condition check for error
    await page.waitForTimeout(5000)
    if (await page.getByText('That Microsoft account doesn’t exist.').isVisible()) {
      console.log("🎉 Correct error displayed for invalid login");

    await page.waitForTimeout(3000)

    } else if (await page.getByText('Access Denied').isVisible()) {
      console.log("⚠️ Access denied message displayed");
    } else {
      console.log("❌ Unexpected behavior: No proper error shown!");
    }

    await verifySignInFailure(page);
    console.log("✅ Sign-in failure verified");
  });

});
