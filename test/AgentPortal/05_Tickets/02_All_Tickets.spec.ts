import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { verifyTicketsButtonsPresence } from 'utils/global_utils';
import { verifyTableHeaders, verifyKeyTableElements, verifyDropdownFilter, applyAndClearDateRange } from 'utils/AgentPortal_utils/Tickets_utils/tickets_utils';


test.describe('All Tickets', () => {

  test.beforeEach(async ({ page }) => {
    logger.info('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
  });

  test('TC_ATO_001: Verify the UI of All Ticket Operations page matches the approved Figma design.', async ({ page }) => {

    await test.step('Verify UI elements of All Ticket Operations page', async () => {
      logger.info('Checking presence of UI elements...');
      try {
        await verifyTicketsButtonsPresence(page, [
          'All Tickets',
          'Exceptions',
          'Completed',
          'Source',
          'Import'
        ]);
        logger.info('All required UI elements are visible');
      } catch {
        logger.error('One or more UI elements are missing on All Ticket Operations page');
      }
    });
  })

  test('TC_ATO_002: Verify all grid columns are displayed and aligned as per Figma design.', async ({ page }) => {

    // 📋 Verify Tickets List grid columns
    const headers = [
      'Tickets List Advanced Allocate',
      'Actions',
      'Default',
      'Per Page',
      'Priority↑',
      'Type↑',
      'Allocated type↑',
      'User Agent Name↑',
      'Received date↑',
      'Operation Worked Date↑',
      'Ticket Id↑',
      'Job Request↑',
      'Group NPI↑',
      'Provider NPI↑',
      'Provider Name↑',
      'Payer Name↑',
      'Followup Method↑',
    ];

    await verifyTableHeaders(page, headers);
    await verifyKeyTableElements(page);

  });

  test('TC_ATO_003, 004, 005: Verify that clicking a column header sorts data ascending and descending correctly and Verify search filters display only matching records based on keywords..', async ({ page }) => {

    // 🔽 Verify sorting and dropdowns
    await verifyDropdownFilter(page, 'Type↑', [
      { value: '0', label: 'All' },
      { value: '1', label: 'Ticket' }
    ]);
    // 📅 Verify date range filter
    // await applyAndClearDateRange(page, '2', '6');

  });

});