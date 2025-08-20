import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';


test.describe('All Tickets', () => {

    test('Verify all grid columns are displayed and aligned as per Figma design.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
        });

        await expect(page.getByText('Tickets List')).toBeVisible();
        await expect(page.getByText('Actions')).toBeVisible();
        await expect(page.getByText('Records Found')).toBeVisible();
        await expect(page.getByText('Default')).toBeVisible();
        await expect(page.getByRole('button', { name: 'settings Columns' })).toBeVisible();
        await expect(page.getByText('Per Page')).toBeVisible();
        // await expect(page.getByText('10', { exact: true })).toBeVisible();
        await expect(page.getByText('Priority↑')).toBeVisible();
        await expect(page.getByText('Type↑', { exact: true })).toBeVisible();
        await expect(page.getByText('Allocated type↑')).toBeVisible();
        await expect(page.getByText('User Agent Name↑')).toBeVisible();
        await expect(page.getByText('Received date↑')).toBeVisible();
        await expect(page.getByText('Worked Date↑')).toBeVisible();
        await expect(page.getByText('Status↑')).toBeVisible();
        await expect(page.getByText('Ticket Id↑')).toBeVisible();
        await expect(page.getByText('Enrollement Type↑')).toBeVisible();
        await expect(page.getByText('Job Request↑')).toBeVisible();
        await expect(page.getByText('Group NPI↑')).toBeVisible();
        await expect(page.getByText('Provider NPI↑')).toBeVisible();
        await expect(page.getByText('Provider Name↑')).toBeVisible();
        await expect(page.getByText('Payer Name↑')).toBeVisible();
        await expect(page.getByText('Followup Method↑')).toBeVisible();
        await expect(page.getByRole('cell', { name: 'Action' }).getByRole('paragraph')).toBeVisible();
    });

    test('Verify sorting, filtering, and dropdown functionality works on all grid columns as per Figma design.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
        });

        await page.getByRole('cell', { name: 'Type↑ All' }).getByRole('combobox').selectOption('0');
        await page.getByRole('cell', { name: 'Type↑ Ticket' }).getByRole('combobox').selectOption('1');
        await page.getByRole('cell', { name: 'Type↑ Email' }).getByRole('combobox').selectOption('');
        await page.getByRole('textbox', { name: 'Select date range' }).click();
        await page.getByRole('button', { name: '14' }).click();
        await page.getByRole('button', { name: '18' }).click();
        await page.getByRole('button', { name: 'Close' }).click();

        await page.getByRole('textbox', { name: 'Select date range' }).click();
        await page.getByRole('button', { name: 'Clear' }).click();
        // await expect(page.getByRole('cell', { name: 'Status↑ All' }).getByRole('combobox')).toBeVisible();
        // await page.getByRole('cell', { name: 'Status↑ All' }).getByRole('combobox').selectOption('0');
        // await page.getByRole('cell', { name: 'Status↑ New' }).getByRole('combobox').selectOption('1');
        // await page.getByRole('cell', { name: 'Status↑ Allocated' }).getByRole('combobox').selectOption('2');
        // await page.waitForTimeout(3000);
        // await expect(page.getByText('Progress').nth(1)).toBeVisible();
        // await page.getByRole('cell', { name: 'Status↑ Progress' }).getByRole('combobox').selectOption('');
        await page.getByRole('textbox', { name: 'Enrollement Type' }).click();
        await page.getByRole('textbox', { name: 'Enrollement Type' }).fill('Individual');
        await expect(page.getByText('Individual').first()).toBeVisible();
        await page.getByRole('textbox', { name: 'Enrollement Type' }).click();
        await page.getByRole('textbox', { name: 'Enrollement Type' }).press('ControlOrMeta+a');
        await page.getByRole('textbox', { name: 'Enrollement Type' }).fill('');

        // await page.getByText('10').click();
        // await page.getByRole('option', { name: '100' }).click();
        // await page.waitForTimeout(3000);
        // await expect(page.getByText('100')).toBeVisible();
        // await page.getByText('100').click();
        // await page.getByRole('option', { name: '10', exact: true }).click();
    });


});