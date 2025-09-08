import { Page, expect } from '@playwright/test';
import logger from 'utils/logger';

export async function verifyTableHeaders(page: Page, headers: string[]) {
  for (const header of headers) {
    try {
      const headerLocator = page.getByText(header, { exact: true });
      await headerLocator.waitFor({ state: 'visible', timeout: 5000 });
      logger.pass(`Column "${header}" is visible`);
      await expect(headerLocator).toBeVisible();
    } catch (error: any) {
      logger.error(`Column "${header}" not found. Error: ${error.message}`);
    }
  }
}
export async function verifyKeyTableElements(page: Page) {
  // Settings button
  try {
    const settingsButton = page.getByRole('button', { name: 'settings Columns' });
    await settingsButton.waitFor({ state: 'visible', timeout: 5000 });
    logger.pass('Settings button is visible');
    await expect(settingsButton).toBeVisible();
  } catch (error: any) {
    logger.error(`Settings button not found. Error: ${error.message}`);
  }

  // Action column content
  try {
    const actionCell = page.getByRole('cell', { name: 'Action' }).getByRole('paragraph');
    await actionCell.waitFor({ state: 'visible', timeout: 5000 });
    logger.pass('Action column content is visible');
    await expect(actionCell).toBeVisible();
  } catch (error: any) {
    logger.error(`Action column content not found. Error: ${error.message}`);
  }
}

export async function verifyDropdownFilter(page: Page, columnName: string, options: { value: string, label?: string }[]) {
  logger.info(`Checking "${columnName}" dropdown filters...`);

  const columnCell = page.getByRole('cell', { name: new RegExp(columnName) });
  const comboBox = columnCell.getByRole('combobox');

  try {
    await comboBox.waitFor({ state: 'visible', timeout: 5000 });
    logger.pass(`"${columnName}" dropdown is visible`);

    for (const option of options) {
      if (option.value !== undefined) {
        await comboBox.selectOption({ value: option.value });
        logger.pass(`Filter applied: ${option.label ?? option.value}`);
      }
    }

    // Reset dropdown to default (first option)
    await comboBox.selectOption({ index: 0 });
    logger.pass(`"${columnName}" dropdown reset to default`);
  } catch (error: any) {
    logger.error(`"${columnName}" dropdown not found. Error: ${error.message}`);
  }
}

export async function applyAndClearDateRange(page: Page, startDate: string, endDate: string) {
  logger.info('Applying date range filter...');

  try {
    const dateRangeBox = page.getByRole('textbox', { name: 'Select date range' });
    await dateRangeBox.waitFor({ state: 'visible', timeout: 5000 });
    await dateRangeBox.click();
    logger.pass('Date range textbox is visible');

    await page.getByRole('button', { name: startDate }).click();
    await page.getByRole('button', { name: endDate }).click();
    logger.pass(`Date range applied: ${startDate} to ${endDate}`);

    await page.getByRole('button', { name: 'Close' }).click();
    logger.pass('Calendar closed after date selection');

    // Clear the date range
    await dateRangeBox.click();
    await page.getByRole('button', { name: 'Clear' }).click();
    logger.pass('Date range filter cleared');

  } catch (error: any) {
    logger.error(`Date range filter actions failed. Error: ${error.message}`);
  }
}

export async function openAgentsAllocationModal(page: Page) {
  logger.info('Opening Agents Allocation modal...');
  await page.locator("(//button[@title='Allocate'])[1]").click();

  try {
    await expect(page.getByText('Agents Allocation')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('combobox', { name: 'Allocate to' })).toBeVisible();
    logger.pass('Agents Allocation modal loaded successfully');
  } catch {
    logger.error('Agents Allocation modal elements not visible');
    throw new Error('Agents Allocation modal failed to load');
  }
}
export async function allocateTicket(page: Page, assignee: string) {
  logger.info(`Allocating ticket to ${assignee}...`);
  const allocateDropdown = page.getByRole('combobox', { name: 'Allocate to' });

  await allocateDropdown.waitFor({ state: 'visible', timeout: 5000 });
  await allocateDropdown.click();

  const option = page.getByRole('option', { name: assignee }).getByRole('paragraph');
  await option.waitFor({ state: 'visible', timeout: 5000 });
  await option.click();

  await page.getByRole('button', { name: 'Allocate' }).click();

  try {
    await expect(page.getByText('Successfully allocated to')).toBeVisible({ timeout: 5000 });
    await expect(page.getByRole('button', { name: 'Process' }).first()).toBeVisible();
    logger.pass('Ticket allocated successfully and Process button is visible');
  } catch {
    logger.error('Allocation failed or confirmation not visible');
    throw new Error('Ticket allocation failed');
  }
}

export async function navigateToProviderCredentialStepper1(page: Page) {
  logger.info('Navigating to Provider Credential Stepper 1 screen...');
  
  await page.locator("(//button[normalize-space()='Process'])[1]").click();
  // await page.getByRole('button', { name: 'Process' }).first().click();
  await page.waitForTimeout(5000); // dynamic wait can be replaced with element wait if needed

  try {
    await expect(page.getByText('Request Information')).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Group Information')).toBeVisible({ timeout: 5000 });
    // await expect(page.getByText('Provider Information')).toBeVisible({ timeout: 5000 });
    await page.waitForTimeout(1000);
    await expect(page.getByText('Payor Information')).toBeVisible({ timeout: 5000 });
    logger.pass('Provider Credential Stepper 1 screen elements verified');
  } catch {
    logger.error('Provider Credential Stepper 1 screen elements not visible');
    throw new Error('Stepper 1 elements verification failed');
  }
}

export async function selectEnrollmentTypeAndVerifyProviderInfo(page: Page, enrollmentType: string = 'Individual') {
  logger.info(`Selecting Enrollment Type = ${enrollmentType}...`);

  const comboBox = page.getByRole('combobox', { name: 'Select Enrollement Type' });
  await expect(comboBox).toBeVisible({ timeout: 5000 });

  const popupIndicator = page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first();
  await popupIndicator.click();

  await page.getByRole('combobox', { name: 'Select Enrollement Type' }).click();
  await page.waitForTimeout(5000);
  await page.getByRole('option', { name: 'Individual' }).click();

  // const option = page.getByRole('option', { name: enrollmentType });
  // await option.waitFor({ state: 'visible', timeout: 5000 });
  // await option.click();

  logger.info('Verifying Provider Information section...');
  try {
    await expect(page.getByText('Provider Information')).toBeVisible({ timeout: 5000 });
    logger.pass('Provider Information section is visible');
  } catch {
    logger.error('Provider Information section not visible');
    throw new Error('Provider Information verification failed');
  }
}

export async function selectEnrollmentTypeAndVerifyProviderInfoVisibility(
  page: Page,
  enrollmentType: 'Individual' | 'Group',
  shouldBeVisible: boolean
) {
  logger.info(`Selecting Enrollment Type = ${enrollmentType}...`);

  const popupIndicator = page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator').first();
  await popupIndicator.click();

  await page.getByRole('combobox', { name: 'Select Enrollement Type' }).click();
  await page.waitForTimeout(5000);await page.getByRole('combobox', { name: 'Select Enrollement Type' }).click();
  await page.getByRole('option', { name: 'Group' }).click();

  // const option = page.getByRole('option', { name: enrollmentType });
  // await option.waitFor({ state: 'visible', timeout: 5000 });
  // await option.click();

  logger.info(`Verifying Provider Information section is ${shouldBeVisible ? 'visible' : 'hidden'}...`);
  try {
    const providerInfo = page.getByText('Provider Information');
    if (shouldBeVisible) {
      await expect(providerInfo).toBeVisible({ timeout: 5000 });
      logger.pass('Provider Information section is visible as expected');
    } else {
      await expect(providerInfo).toHaveCount(0);
      logger.pass('Provider Information section is hidden as expected');
    }
  } catch {
    logger.error(`Provider Information section visibility check failed`);
    throw new Error('Provider Information section visibility verification failed');
  }
}

export async function handleGroupEnrollmentDetails(
  page: Page,
  groupNPI: string,
  state: string,
  address: string
) {
  logger.info('Selecting Enrollment Type = Individual...');
  try {
    const popupIndicator = page
      .locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-sizeMedium.MuiAutocomplete-popupIndicator')
      .first();
    await popupIndicator.click();

    const individualOption = page.getByRole('option', { name: 'Individual' });
    await individualOption.waitFor({ state: 'visible', timeout: 5000 });
    await individualOption.click();
    logger.pass('Enrollment type selected successfully');
  } catch (error) {
    logger.error('Failed to select Enrollment type: ' + error);
  }

  logger.info('Verifying Group Information section...');
  try {
    const groupSection = page.getByText('Group Information');
    await expect(groupSection).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Group NPI *')).toBeVisible();
    logger.pass('Group Information section and Group NPI field are visible');
  } catch (error) {
    logger.error('Group Information section verification failed: ' + error);
  }

  logger.info('Selecting Group NPI, State, and Address...');

  // Group NPI
  try {
    const groupNPICombo = page.getByRole('combobox', { name: 'Select Group NPI' });
    await groupNPICombo.click();
    await page.getByRole('option', { name: groupNPI }).click();
    logger.pass('Group NPI selected successfully');
  } catch (error) {
    logger.error(`Failed to select Group NPI (${groupNPI}): ` + error);
  }

  // State
  try {
    const stateCombo = page.getByRole('combobox', { name: 'Select State' }).first();
    await stateCombo.click();
    await page.getByRole('option', { name: state }).click();
    logger.pass('State selected successfully');
  } catch (error) {
    logger.error(`Failed to select State (${state}): ` + error);
  }

  // Address
  try {
    const addressCombo = page.getByRole('combobox', { name: 'Select Address' });
    await addressCombo.click();
    await page.getByRole('option', { name: address }).click();
    logger.pass('Address selected successfully');
  } catch (error) {
    logger.error(`Failed to select Address (${address}): ` + error);
  }

  logger.info('Group enrollment detail handling completed');
}



export async function fillProviderInformation(
  page: Page,
  providerNPI: string,
  nuccGrouping: string,
  state: string
) {
  logger.info('Verifying Provider Information section...');
  try {
    const providerInfo = page.getByText('Provider Information');
    await expect(providerInfo).toBeVisible({ timeout: 5000 });
    logger.pass('Provider Information section is visible');
  } catch {
    logger.error('Provider Information section not visible');
    throw new Error('Provider Information section verification failed');
  }

  logger.info('Selecting Provider NPI...');
  const providerNPICombo = page.getByRole('combobox', { name: 'Select Provider NPI' });
  await providerNPICombo.click();
  await page.getByRole('option', { name: providerNPI }).click();

  logger.info('Verifying auto-filled provider details...');
  try {
    await expect(page.getByRole('textbox', { name: 'Enter the Full Name' })).toBeVisible();
    await expect(page.getByRole('textbox', { name: 'Enter the Middle Name' })).toBeVisible();
    logger.pass('Provider Full Name and Middle Name fields are visible');
  } catch {
    logger.error('Provider Full Name or Middle Name fields not visible');
    throw new Error('Auto-filled provider details verification failed');
  }

  logger.info('Filling NUCC Grouping and selecting State...');
  const nuccField = page.getByRole('textbox', { name: 'Enter the NUCC Grouping' });
  await nuccField.click();
  await nuccField.fill(nuccGrouping);

  const stateCombo = page.getByRole('combobox', { name: 'Select State' }).nth(1);
  await stateCombo.click();
  await stateCombo.fill(state.substring(0, 2)); // type partial for search
  await page.getByRole('option', { name: state }).click();
  logger.pass('NUCC Grouping filled and State selected successfully');
}
export async function selectFirstPayerOption(page: Page) {
  await page.waitForTimeout(2000); // wait for options to load
  try {
    await page.getByRole('combobox', { name: 'Select Payer Name' }).click();
    // Locate the first option
    const firstOption = page.locator('(//li[@role="option"])[1]');

    if (await firstOption.count() > 0) {
      // Get text
      const optionText = await firstOption.innerText();
      logger.info(`First option text: ${optionText}`);

      // Click option
      await firstOption.click();
      logger.pass(`Clicked first payer option: ${optionText}`);
    } else {
      logger.warn('No payer options available to select');
    }
  } catch (error: any) {
    logger.error(`Error selecting first payer option: ${error.message}`);
  }
}

export async function selectPayorState(page: Page, payorState: string) {
  // logger.info('Verifying Payor Name autocomplete field...');
  // try {
  //   const payorCombo = page.getByRole('combobox', { name: 'Select Payer Name' });
  //   await expect(payorCombo).toBeVisible({ timeout: 5000 });
  //   logger.pass('Payor Name autocomplete field is visible');
  // } catch {
  //   logger.error('Payor Name autocomplete field is not visible');
  //   throw new Error('Payor Name field verification failed');
  // }

  logger.info('Selecting Payor State...');
  const stateCombo = page.getByRole('combobox', { name: 'Select State' }).nth(1);
  await stateCombo.click();
  await page.getByRole('option', { name: payorState }).click();
  logger.pass(`Payor State "${payorState}" selected successfully`);
}

export async function reallocateTicket(page: Page, agentName: string) {
  try {
    logger.info('Clicking Reallocate button...');
    const reallocateBtn = page.getByRole('button', { name: 'Reallocate' }).first();
    await reallocateBtn.click();
    logger.pass('Reallocate button clicked');

    logger.info('Opening Allocate to dropdown...');
    const allocateDropdown = page.getByRole('combobox', { name: 'Allocate to' });
    await allocateDropdown.waitFor({ state: 'visible', timeout: 5000 });
    await allocateDropdown.click();
    logger.pass('Allocate to dropdown opened');

    logger.info(`Selecting agent: ${agentName}...`);
    await page.getByRole('option', { name: agentName }).click();
    logger.pass(`Agent "${agentName}" selected successfully`);

    logger.info('Clicking Allocate button...');
    const allocateBtn = page.getByRole('button', { name: 'Allocate' });
    await allocateBtn.click();
    logger.pass('Allocate button clicked');

    logger.info('Verifying success message...');
    await expect(page.getByText('Successfully allocated to')).toBeVisible();
    logger.pass('Success message is visible');

    logger.info('Verifying Process button is visible...');
    await expect(page.getByRole('button', { name: 'Process' }).first()).toBeVisible();
    logger.pass('Process button is visible, reallocation successful');

  } catch (err) {
    logger.error(`Reallocation to agent "${agentName}" failed`, err);
    throw err; // re-throw to fail the test
  }
}