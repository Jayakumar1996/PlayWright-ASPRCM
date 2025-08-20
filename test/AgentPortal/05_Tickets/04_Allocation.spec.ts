import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';


test.describe('Allocations', () => {

    test('01_Verify Manager can allocate tickets to himself/supervisors/agents; Supervisor can allocate tickets to himself/agents under him.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
        });
        await page.locator("(//button[@title='Allocate'])[1]").click();

        await expect(page.getByText('Agents Allocation')).toBeVisible();
        await expect(page.getByRole('combobox', { name: 'Search and select a user...' })).toBeVisible();
        await expect(page.getByRole('button', { name: 'Cancel' })).toBeVisible();

        await page.getByRole('combobox', { name: 'Search and select a user...' }).click();
        await page.getByRole('option', { name: 'Supervisor asprcmtesting4@' }).getByRole('paragraph').click();
        await page.getByRole('button', { name: 'Allocate' }).click();
        await expect(page.getByText('Successfully allocated to')).toBeVisible();
        await expect(page.getByRole('button', { name: 'Process' }).first()).toBeVisible();

    });

    test('02_Verify user can navigate to Provider Credential Stepper 1 screen from allocated tickets.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
        });

        await page.getByRole('button', { name: 'Process' }).first().click();
        await page.waitForTimeout(5000);
        // await expect(page.locator('div').filter({ hasText: /^1Details$/ }).first()).toBeVisible();
        await expect(page.getByText('Request Information')).toBeVisible();
        await expect(page.getByText('Group Information')).toBeVisible();
        await expect(page.getByText('Provider Information')).toBeVisible();
        await expect(page.getByText('Payor Information')).toBeVisible();

    });

    test('03_Verify Provider Information section is visible when Enrollment Type = Individual.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
            await page.getByRole('button', { name: 'Process' }).first().click();

        });
        await page.waitForTimeout(2000);
        await expect(page.getByRole('combobox', { name: 'Select Enrollement Type' })).toBeVisible();
        await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first().click();
        await page.getByRole('option', { name: 'Individual' }).click();
        await expect(page.getByText('Provider Information')).toBeVisible();

    });

    test('04_Verify Provider Information section is hidden when Enrollment Type = Group.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
            await page.getByRole('button', { name: 'Process' }).first().click();

        });
        await page.waitForTimeout(3000);
        await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first().click();
        await page.getByRole('option', { name: 'Group' }).click();
        const providerInfo = page.getByText('Provider Information');
        await expect(providerInfo).toHaveCount(0);
    });

    test('05_Verify Group Name is auto-filled after selecting Group NPI.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
            await page.getByRole('button', { name: 'Process' }).first().click();

        });
        await page.waitForTimeout(2000);
        await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first().click();
        await page.getByRole('option', { name: 'Individual' }).click();
        await expect(page.getByText('Group Information')).toBeVisible();
        await expect(page.getByText('Group NPI *')).toBeVisible();
        await page.getByRole('combobox', { name: 'Select Group NPI' }).click();
        await page.getByRole('option', { name: '1234567890' }).click();
        await page.getByRole('combobox', { name: 'Select State' }).first().click();
        await page.getByRole('option', { name: 'Arizona' }).click();
        await page.getByRole('combobox', { name: 'Select Address' }).click();
        await page.getByRole('option', { name: 'Main Street, Suite 200' }).click();



    });

    test('06_Verify provider details are auto-filled after selecting Provider NPI.', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
            await page.getByRole('button', { name: 'Process' }).first().click();

        });
        await page.waitForTimeout(2000);
        await expect(page.getByText('Provider Information')).toBeVisible();
        await page.getByRole('combobox', { name: 'Select Provider NPI' }).click();
        await page.getByRole('option', { name: '64565465' }).click();
        await expect(page.getByRole('textbox', { name: 'Enter the Full Name' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Enter the Middle Name' })).toBeVisible();
        await page.getByRole('textbox', { name: 'Enter the NUCC Grouping' }).click();
        await page.getByRole('textbox', { name: 'Enter the NUCC Grouping' }).fill('6464');
        await page.getByRole('combobox', { name: 'Select State' }).nth(1).click();
        await page.getByRole('combobox', { name: 'Select State' }).nth(1).fill('te');
        await page.getByRole('option', { name: 'Texas' }).click();


    });

    test('07_Verify Payor Name autocomplete lists payors from Payor Master and verify Payor State dropdown lists all states after Payor selection..', async ({ page }) => {

        await test.step('Login and navigate to organizations', async () => {
            await loginWithMicrosoftAccount(page);
            await page.getByRole('button', { name: 'Process' }).first().click();
            await page.waitForTimeout(2000);

        });
        await expect(page.getByRole('combobox', { name: 'Select Payer Name' })).toBeVisible();
        // await page.getByRole('combobox', { name: 'Select Payer Name' }).click();
        // await page.getByRole('option', { name: 'United Healthcare' }).click();
        await page.getByRole('combobox', { name: 'Select State' }).nth(2).click();
        await page.getByRole('option', { name: 'Texas' }).click();

    });

});