import { test, expect } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule, loginWithMicrosoftAccount } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import logger from '../../../utils/logger';
import { reallocateTicket } from 'utils/AgentPortal_utils/Tickets_utils/tickets_utils';
import { addAndCloseTicket } from 'utils/AgentPortal_utils/Tickets_utils/createTicket_utils';


test.describe('ReAllocation Tests', () => {

  test('TC_ATO_008_Verify Manager/Supervisor ticket reallocation', async ({ page }) => {

    await test.step('Login with Microsoft account', async () => {
      await loginWithMicrosoftAccount(page);
    });
    await reallocateTicket(page, 'Agent asprcmtesting5@');

  });

  test('TC_CLIENT_009_Close ticket flow', async ({ page }) => {
  
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
  
      const testData = {
        subject: 'Billing Discrepancy in Claim #12345',
        description: 'Claim #12345 shows incorrect billed amount of $450 instead of $400.',
        jobRequest: 'Revalidate NPI for existing provider',
        providerNpi: '1789654321',
        payorName: 'Blue Cross Blue Shield',
        state: 'Arizona',
        closeReason: 'Ticket is going to close.'
      };
  
      await addAndCloseTicket(page, testData);
  
    });
});
