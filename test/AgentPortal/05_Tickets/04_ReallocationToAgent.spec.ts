import { test, expect } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoft, approveSignInRequest, verifyTicketsModule, loginWithMicrosoftAccount } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { authConfig } from '../../../utils/AgentPortal_utils/config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import logger from '../../../utils/logger';
import { reallocateTicket } from 'utils/AgentPortal_utils/Tickets_utils/tickets_utils';


test.describe('ReAllocation Tests', () => {

  test('TC_ATO_008_Verify Manager/Supervisor ticket reallocation', async ({ page }) => {

    await test.step('Login with Microsoft account', async () => {
      await loginWithMicrosoftAccount(page);
    });
    await reallocateTicket(page, 'Agent asprcmtesting5@');

  });
});
