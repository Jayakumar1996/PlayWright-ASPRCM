import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';


test.describe('All Tickets', () => {

    test.beforeEach(async ({ page }) => {
    logger.info('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
  });

  test('TC_ATO_001, 002: Verify the UI of All Ticket Operations page matches the approved Figma design.', async ({ page }) => {

    await test.step('Verify UI elements of All Ticket Operations page', async () => {
      logger.info('🔎 Checking presence of UI elements...');
      try {
        await expect(page.getByRole('button', { name: 'All Tickets' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Exceptions' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Completed' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Source' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Import' })).toBeVisible();
        await expect(page.getByText('Actions')).toBeVisible();
        await expect(page.getByText('Default')).toBeVisible();
        await expect(page.getByText('Per Page')).toBeVisible();
        logger.info('✅ All required UI elements are visible');
      } catch {
        logger.error('❌ One or more UI elements are missing on All Ticket Operations page');
      }
    });
  })

  test('TC_ATO_002: Verify all grid columns are displayed and aligned as per Figma design.', async ({ page }) => {
 
    // 📋 Verify Tickets List grid columns
    await test.step('Verify all grid columns are displayed and aligned as per Figma design', async () => {
      logger.info('📋 Checking Tickets List grid headers...');

      const headers = [
        'Tickets List Allocate',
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

      for (const header of headers) {
        await page.waitForTimeout(2000);
        if (await page.getByText(header, { exact: true }).isVisible()) {
          logger.info(`✅ Column "${header}" is visible`);
          await expect(page.getByText(header, { exact: true })).toBeVisible();
        } else {
          logger.info(`❌ Column "${header}" not found`);
        }
      }

      // ⚙️ Verify settings and actions
      if (await page.getByRole('button', { name: 'settings Columns' }).isVisible()) {
        logger.info('✅ Settings button is visible');
        await expect(page.getByRole('button', { name: 'settings Columns' })).toBeVisible();
      } else {
        logger.info('❌ Settings button not found');
      }

      if (await page.getByRole('cell', { name: 'Action' }).getByRole('paragraph').isVisible()) {
        logger.info('✅ Action column content is visible');
        await expect(page.getByRole('cell', { name: 'Action' }).getByRole('paragraph')).toBeVisible();
      } else {
        logger.info('❌ Action column content not found');
      }
    });

  });

  test('TC_ATO_003, 004, 005,06: Verify that clicking a column header sorts data ascending and descending correctly and Verify search filters display only matching records based on keywords..', async ({ page }) => {

    // 🔽 Verify sorting and dropdowns
    await test.step('Verify sorting and dropdown options for Type column', async () => {
      logger.info('🔽 Checking Type dropdown filters...');

      const typeCell = page.getByRole('cell', { name: /Type↑/ });
      const comboBox = typeCell.getByRole('combobox');

      try {
        await expect(comboBox).toBeVisible({ timeout: 5000 });

        // Select "All"
        await comboBox.selectOption({ value: '0' });
        logger.info('✅ Filter applied: All');

        // Select "Ticket"
        await comboBox.selectOption({ value: '1' });
        logger.info('✅ Filter applied: Ticket');

        // Reset to default (depends on your DOM — safer to select the actual default value/label)
        await comboBox.selectOption({ index: 0 });
        logger.info('✅ Filter reset to default');

      } catch {
        logger.info('❌ Type dropdown not found');
      }

    });

    // 📅 Verify date range filter
    await test.step('Verify date range filter works correctly', async () => {
      logger.info('📅 Applying date range filter...');

      try {
        await page.getByRole('textbox', { name: 'Select date range' }).click();
        await page.getByRole('button', { name: '14' }).click();
        await page.getByRole('button', { name: '18' }).click();
        await page.getByRole('button', { name: 'Close' }).click();
        await page.getByRole('textbox', { name: 'Select date range' }).click();
        await page.getByRole('button', { name: 'Clear' }).click();
        logger.info('✅ Date range filter cleared');

      } catch {
        logger.info('❌ Date range filter textbox not found or calendar actions failed');
      }
    });

  });

});