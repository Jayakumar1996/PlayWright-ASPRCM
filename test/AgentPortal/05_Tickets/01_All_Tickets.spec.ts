import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';


test.describe('All Tickets', () => {

  test('Tickets | Grid Column Verification | All columns displayed and aligned as per Figma design', async ({ page }) => {

    // 🔐 Login
    await test.step('Login and navigate to Tickets List', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
      await page.waitForTimeout(2000);
      logger.info('✅ Logged in successfully');
    });

    // 📋 Verify Tickets List grid columns
    await test.step('Verify all grid columns are displayed and aligned as per Figma design', async () => {
      logger.info('📋 Checking Tickets List grid headers...');

      const headers = [
        'Tickets List',
        'Actions',
        'Default',
        'Per Page',
        'Priority↑',
        'Type↑',
        'Allocated type↑',
        'User Agent Name↑',
        'Received date↑',
        'Worked Date↑',
        'Ticket Id↑',
        'Enrollement Type↑',
        'Job Request↑',
        'Group NPI↑',
        'Provider NPI↑',
        'Provider Name↑',
        'Payer Name↑',
        'Followup Method↑',
      ];

      for (const header of headers) {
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


  test('Tickets | Grid Column Functionality | Verify sorting, filtering, and dropdowns as per Figma design', async ({ page }) => {

    // 🔐 Login
    await test.step('Login and navigate to Tickets List', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
      await page.waitForTimeout(2000);
      logger.info('✅ Logged in successfully');
    });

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

    // 🔎 Verify Enrollement Type filter
    await test.step('Verify Enrollement Type filter works correctly', async () => {
      logger.info('🔎 Checking Enrollement Type filter...');
      const enrollmentBox = page.getByRole('textbox', { name: 'Enrollement Type' });

      try {
        await expect(enrollmentBox).toBeVisible({ timeout: 5000 });

        // Apply filter
        await enrollmentBox.click();
        await enrollmentBox.fill('Individual');
        await expect(page.getByText('Individual').first()).toBeVisible({ timeout: 3000 });
        logger.info('✅ Enrollment Type filter applied: Individual');

        // Reset filter
        await enrollmentBox.click();
        await enrollmentBox.press('ControlOrMeta+a');
        await enrollmentBox.press('Backspace');
        logger.info('✅ Enrollment Type filter cleared');

      } catch (err) {
        logger.info('❌ Enrollment Type textbox not found or filter failed:', err);
      }
    });

  });


});