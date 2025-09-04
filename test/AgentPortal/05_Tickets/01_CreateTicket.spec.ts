import { test, expect, Page } from '@playwright/test';
import { navigateToLoginPage, loginWithMicrosoftAccount } from '../../../utils/AgentPortal_utils/authUtils';
import { clientBaseURL } from 'playwright.config';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import logger from '../../../utils/logger';
import { addAndCloseTicket, createNewTicket, loginAndOpenTickets, markTicketReadyForAllocation, openFirstSourceTicket, sendMessageToClient, verifyAllTicketsPage, verifyAllTicketsSearch, verifyNotificationsAndTickets, verifySourceListPage, verifySourceTicketFlow, verifySqlInjectionTicketSearch, verifyTicketDetailsHeading, verifyTicketNotification, verifyTicketsFlow, verifyTicketsSortingAndSelection } from 'utils/AgentPortal_utils/Tickets_utils/createTicket_utils';
import { searchAndVerifyNoRecords } from 'utils/global_utils';


test.describe('Login Tests- Client Portal', () => {

  test('TC_CLIENT_001: Verify that Admin/SubAdmin users created in Organization/Sub-Organization settings with Agent portal access can log in successfully to the Client Portal.', async ({ page }) => {

    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');

  });

  test('TC_CLIENT_002, 013: Verify Admin/SubAdmin can create a ticket', async ({ page }) => {


    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');

    const ticketData = {
      subject: 'Billing Discrepancy in Claim #12345',
      description: 'Claim #12345 shows incorrect billed amount of $450 instead of $400.',
      jobRequest: 'Revalidate NPI for existing provider',
      providerNpi: '1789654321',
      payorName: 'Blue Cross Blue Shield',
      ticketType: 'Provider Credentialing',
      priority: 'Medium',
      enrollmentType: 'Individual',
      state: 'Arizona'
    };

    await createNewTicket(page, ticketData);
  });

  test('TC_CLIENT_003: Verify Manager & Supervisor receive notifications for new ticket', async ({ page }) => {


     await loginWithMicrosoftAccount(page);
     await page.waitForTimeout(3000);

    await verifyTicketNotification(page);
await markTicketReadyForAllocation(page);
await verifyAllTicketsPage(page);
  });

  test('TC_CLIENT_004: Verify Manager/Supervisor reply triggers email to client', async ({ page }) => {

    await loginAndOpenTickets(page);
    await openFirstSourceTicket(page);
    await verifyTicketDetailsHeading(page);
    await sendMessageToClient(page, 'Ready for Allocation by Supervisor');
    await verifySourceListPage(page);

  });

  test('TC_CLIENT_005: Verify client reply triggers notification to original responder', async ({ page }) => {


    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
    await page.waitForTimeout(3000);

    const testData = {
      notificationMessage: 'Ready for Allocation by Supervisor'
    };

    await verifyNotificationsAndTickets(page, testData);

  });

  test('TC_CLIENT_007_Verify Ticket Module UI against Figma', async ({ page }) => {

    await page.waitForTimeout(3000);
    await loginWithMicrosoftAccount(page);

    const testData = {
      messageText: 'Hello World',
    };

    await verifySourceTicketFlow(page, testData);

  });

  test('TC_CLIENT_008, 012_Ensure required field errors appear when fields are left blank', async ({ page }) => {


    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
    await verifyTicketsFlow(page);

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

  test('TC_CLIENT_010_Ensure search and filters work correctly', async ({ page }) => {

    await loginWithMicrosoftAccount(page);

    const testData = {
      ticketId: '000000059',
      userAgent: 'mani'
    };

    await verifyAllTicketsSearch(page, testData);

  });

  test('TC_CLIENT_011_Ensure invalid search doesn’t break system', async ({ page }) => {

    await loginWithMicrosoftAccount(page);
    const testData = {
      injectionString: "';--"
    };

    await verifySqlInjectionTicketSearch(page, testData);


  });
  test('TC_CLIENT_014, 015_Verify sorting functionality and Verify pagination functionality', async ({ page }) => {

    await page.goto(clientBaseURL);
    await verifyInitialPageElements(page);
    await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
    await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');

    await verifyTicketsSortingAndSelection(page);


  });

});

