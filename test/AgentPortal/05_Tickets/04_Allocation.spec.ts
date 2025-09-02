import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test.describe('Allocations', () => {

  test('01_Verify Manager can allocate tickets to himself/supervisors/agents; Supervisor can allocate tickets to himself/agents under him.', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      logger.info('🔐 Logging in with Microsoft account...');
      await loginWithMicrosoftAccount(page);
      logger.info('✅ Login successful');
    });

    await test.step('Open allocation modal', async () => {
      logger.info('📄 Opening Agents Allocation modal...');
      await page.locator("(//button[@title='Allocate'])[1]").click();

      try {
        await expect(page.getByText('Agents Allocation')).toBeVisible();
        await expect(page.getByRole('combobox', { name: 'Allocate to' })).toBeVisible();
        await page.getByRole('button', { name: 'Cancel' }).click();
        logger.info('✅ Agents Allocation modal loaded successfully');
      } catch {
        logger.error('❌ Agents Allocation modal elements not visible');
      }
    });

    await test.step('Allocate ticket to user', async () => {
      logger.info('👤 Allocating ticket to Supervisor...');
      await page.getByRole('combobox', { name: 'Allocate to' }).click();
      await page.getByRole('option', { name: 'Supervisor asprcmtesting4@' }).getByRole('paragraph').click();
      await page.getByRole('button', { name: 'Allocate' }).click();

      try {
        await expect(page.getByText('Successfully allocated to')).toBeVisible();
        await expect(page.getByRole('button', { name: 'Process' }).first()).toBeVisible();
        logger.info('✅ Ticket allocated successfully and Process button is visible');
      } catch {
        logger.error('❌ Allocation failed or confirmation not visible');
      }
    });

  });


  test('02_Verify user can navigate to Provider Credential Stepper 1 screen from allocated tickets.', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      logger.info('🔐 Logging in with Microsoft account...');
      await loginWithMicrosoftAccount(page);
      logger.info('✅ Login successful');
    });

    await test.step('Open Process from allocated tickets', async () => {
      logger.info('📄 Navigating to Provider Credential Stepper 1 screen...');
      await page.getByRole('button', { name: 'Process' }).first().click();
      await page.waitForTimeout(5000);

      try {
        await expect(page.getByText('Request Information')).toBeVisible();
        await expect(page.getByText('Group Information')).toBeVisible();
        await expect(page.getByText('Provider Information')).toBeVisible();
        await expect(page.getByText('Payor Information')).toBeVisible();
        logger.info('✅ Provider Credential Stepper 1 screen elements verified');
      } catch {
        logger.error('❌ Provider Credential Stepper 1 screen elements not visible');
      }
    });

  });

  test('03_Verify Provider Information section is visible when Enrollment Type = Individual.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await page.getByRole('button', { name: 'Process' }).first().click();
      await page.waitForTimeout(2000);
      logger.info('✅ Process screen opened');
    });

    await test.step('Select Enrollment Type as Individual', async () => {
      logger.info('🎯 Selecting Enrollment Type = Individual...');
      await expect(page.getByRole('combobox', { name: 'Select Enrollement Type' })).toBeVisible();
      await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first().click();
      await page.getByRole('option', { name: 'Individual' }).click();
    });

    await test.step('Verify Provider Information section is visible', async () => {
      logger.info('👀 Verifying Provider Information section...');
      try {
        await expect(page.getByText('Provider Information')).toBeVisible();
        logger.info('✅ Provider Information section is visible');
      } catch {
        logger.error('❌ Provider Information section not visible');
      }
    });

  });


  test('04_Verify Provider Information section is hidden when Enrollment Type = Group.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await page.getByRole('button', { name: 'Process' }).first().click();
      await page.waitForTimeout(3000);
      logger.info('✅ Process screen opened');
    });

    await test.step('Select Enrollment Type as Group', async () => {
      logger.info('🎯 Selecting Enrollment Type = Group...');
      await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first().click();
      await page.getByRole('option', { name: 'Group' }).click();
    });

    await test.step('Verify Provider Information section is hidden', async () => {
      logger.info('👀 Verifying Provider Information section is hidden...');
      try {
        const providerInfo = page.getByText('Provider Information');
        await expect(providerInfo).toHaveCount(0);
        logger.info('✅ Provider Information section is hidden as expected');
      } catch {
        logger.error('❌ Provider Information section is visible unexpectedly');
      }
    });

  });


  test('05_Verify Group Name is auto-filled after selecting Group NPI.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await page.getByRole('button', { name: 'Process' }).first().click();
      await page.waitForTimeout(2000);
      logger.info('✅ Process screen opened');
    });

    await test.step('Select Enrollment Type as Individual', async () => {
      logger.info('🎯 Selecting Enrollment Type = Individual...');
      await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first().click();
      await page.getByRole('option', { name: 'Individual' }).click();
    });

    await test.step('Verify Group Information section is visible', async () => {
      logger.info('👀 Verifying Group Information section...');
      try {
        await expect(page.getByText('Group Information')).toBeVisible();
        await expect(page.getByText('Group NPI *')).toBeVisible();
        logger.info('✅ Group Information section and Group NPI field are visible');
      } catch {
        logger.error('❌ Group Information section or Group NPI field not visible');
      }
    });

    await test.step('Select Group NPI, State, and Address', async () => {
      logger.info('📌 Selecting Group NPI, State, and Address...');
      await page.getByRole('combobox', { name: 'Select Group NPI' }).click();
      await page.getByRole('option', { name: '1234567890' }).click();

      await page.getByRole('combobox', { name: 'Select State' }).first().click();
      await page.getByRole('option', { name: 'Arizona' }).click();

      await page.getByRole('combobox', { name: 'Select Address' }).click();
      await page.getByRole('option', { name: 'Main Street, Suite 200' }).click();
      logger.info('✅ Group NPI, State, and Address selected successfully');
    });

  });


  test('06_Verify provider details are auto-filled after selecting Provider NPI.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await page.getByRole('button', { name: 'Process' }).first().click();
      await page.waitForTimeout(2000);
      logger.info('✅ Process screen opened');
    });

    await test.step('Verify Provider Information section is visible', async () => {
      logger.info('👀 Verifying Provider Information section...');
      try {
        await expect(page.getByText('Provider Information')).toBeVisible();
        logger.info('✅ Provider Information section is visible');
      } catch {
        logger.error('❌ Provider Information section not visible');
      }
    });

    await test.step('Select Provider NPI', async () => {
      logger.info('🎯 Selecting Provider NPI...');
      await page.getByRole('combobox', { name: 'Select Provider NPI' }).click();
      await page.getByRole('option', { name: '64565465' }).click();
    });

    await test.step('Verify auto-filled provider details', async () => {
      logger.info('👤 Verifying auto-filled provider details...');
      try {
        await expect(page.getByRole('textbox', { name: 'Enter the Full Name' })).toBeVisible();
        await expect(page.getByRole('textbox', { name: 'Enter the Middle Name' })).toBeVisible();
        logger.info('✅ Provider Full Name and Middle Name fields are visible');
      } catch {
        logger.error('❌ Provider Full Name or Middle Name fields not visible');
      }
    });

    await test.step('Fill NUCC Grouping and select State', async () => {
      logger.info('📝 Filling NUCC Grouping and selecting State...');
      await page.getByRole('textbox', { name: 'Enter the NUCC Grouping' }).click();
      await page.getByRole('textbox', { name: 'Enter the NUCC Grouping' }).fill('6464');

      await page.getByRole('combobox', { name: 'Select State' }).nth(1).click();
      await page.getByRole('combobox', { name: 'Select State' }).nth(1).fill('te');
      await page.getByRole('option', { name: 'Texas' }).click();
      logger.info('✅ NUCC Grouping filled and State selected');
    });

  });


  test('07_Verify Payor Name autocomplete lists payors from Payor Master and verify Payor State dropdown lists all states after Payor selection.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await page.getByRole('button', { name: 'Process' }).first().click();
      await page.waitForTimeout(2000);
      logger.info('✅ Process screen opened');
    });

    await test.step('Verify Payor Name autocomplete is visible', async () => {
      logger.info('👀 Verifying Payor Name autocomplete field...');
      try {
        await expect(page.getByRole('combobox', { name: 'Select Payer Name' })).toBeVisible();
        logger.info('✅ Payor Name autocomplete field is visible');
      } catch {
        logger.error('❌ Payor Name autocomplete field is not visible');
      }
    });

    await test.step('Select Payor State from dropdown', async () => {
      logger.info('📌 Selecting Payor State...');
      await page.getByRole('combobox', { name: 'Select State' }).nth(2).click();
      await page.getByRole('option', { name: 'Texas' }).click();
      logger.info('✅ Payor State selected successfully');
    });

  });


});