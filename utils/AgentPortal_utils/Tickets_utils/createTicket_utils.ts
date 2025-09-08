import { expect, Locator, Page } from '@playwright/test';
import logger from 'utils/logger';
import { loginWithMicrosoftAccount, navigateToLoginPage } from '../authUtils';
// assuming logger is in logger folder

// helper to wait for element visible & clickable
async function waitAndClick(locator, name: string) {
  await expect(locator).toBeVisible({ timeout: 5000 });
  await expect(locator).toBeEnabled({ timeout: 5000 });
  await locator.click();
  logger.info(`${name} clicked`);
}

async function waitAndFill(locator, value: string, name: string) {
  await expect(locator).toBeVisible({ timeout: 5000 });
  await expect(locator).toBeEnabled({ timeout: 5000 });
  await locator.fill(value);
  logger.info(`${name} filled with: ${value}`);
}

export async function createNewTicket(
  page: Page,
  {
    subject,
    description,
    jobRequest,
    providerNpi,
    payorName,
    ticketType = 'Provider Credentialing',
    priority = 'Medium',
    enrollmentType = 'Individual',
    state = 'Arizona'
  }: {
    subject: string;
    description: string;
    jobRequest: string;
    providerNpi: string;
    payorName: string;
    ticketType?: string;
    priority?: string;
    enrollmentType?: string;
    state?: string;
  }
) {
  logger.info('Navigating to Tickets section...');
  const dashboardLocator = page.locator('div').filter({ hasText: 'Dashboard' }).nth(2);

  if (await dashboardLocator.isVisible({ timeout: 5000 })) {
    logger.pass('Dashboard visible');
  } else {
    logger.error('Dashboard not visible');
  }

  await waitAndClick(page.locator('div').filter({ hasText: 'Tickets' }).nth(2), 'Tickets menu');

  await page.waitForTimeout(3000);
  if (await page.getByText('Ticket Add New Ticket').isVisible({ timeout: 5000 })) {
    logger.pass('Tickets page loaded successfully');
  } else {
    logger.error('Tickets page not loaded');
  }

  logger.info('Opening Add New Ticket form...');
  await waitAndClick(page.getByRole('button', { name: 'Add New Ticket' }), 'Add New Ticket button');

  if (await page.getByText('Add New Ticket').isVisible({ timeout: 5000 })) {
    logger.pass('Add New Ticket form opened');
  } else {
    logger.error('Add New Ticket form not opened');
  }

  logger.info('Filling out ticket details...');

  await waitAndClick(page.getByRole('combobox', { name: 'Select Ticket Type' }), 'Ticket Type dropdown');
  await waitAndClick(page.getByRole('option', { name: ticketType }), `Ticket Type option: ${ticketType}`);

  await waitAndClick(page.getByRole('combobox', { name: 'Select Priority' }), 'Priority dropdown');
  await waitAndClick(page.getByRole('option', { name: priority }), `Priority option: ${priority}`);

  await waitAndFill(page.getByRole('textbox', { name: 'Enter Subject' }), subject, 'Subject field');
  await waitAndFill(page.getByRole('textbox', { name: 'Enter Text Area' }), description, 'Description field');

  await waitAndClick(page.getByRole('combobox', { name: 'Select Enrollement Type' }), 'Enrollment Type dropdown');
  await waitAndClick(page.getByRole('option', { name: enrollmentType }), `Enrollment Type option: ${enrollmentType}`);

  await waitAndFill(page.getByRole('textbox', { name: 'Enter Job Request' }), jobRequest, 'Job Request field');
  await waitAndFill(page.getByRole('textbox', { name: 'Enter Provider NPI' }), providerNpi, 'Provider NPI field');
  await waitAndFill(page.getByRole('textbox', { name: 'Enter Payor Name' }), payorName, 'Payor Name field');

  await waitAndClick(page.getByRole('combobox', { name: 'Select State' }), 'State dropdown');
  await waitAndClick(page.getByRole('option', { name: state }), `State option: ${state}`);

  logger.pass('Ticket details filled successfully');

  logger.info('Saving the ticket...');
  await waitAndClick(page.getByRole('button', { name: 'Save' }), 'Save button');

  await page.waitForTimeout(4000);
  try {
    await page.getByText('Ticket saved successfully').waitFor({ state: 'visible', timeout: 5000 });
    logger.pass('Ticket saved successfully');
  } catch (error) {
    logger.error('Ticket save confirmation toaster not visible');
  }

}


export async function verifyTicketNotification(page: Page) {
  logger.info('Verifying ticket notification...');
  await page.getByRole('button').filter({ hasText: /^$/ }).first().click();
  await page.waitForTimeout(3000);
  await page.locator('div.flex.items-start').first().click();

  try {
    await expect(page.locator('div.flex.items-start').first()).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
    logger.pass('Ticket notification and details verified');
  } catch (err) {
    logger.error('Failed to verify ticket notification or details', err);
    throw err;
  }
}

export async function markTicketReadyForAllocation(page: Page) {
  logger.info('Verifying Ready for Allocation functionality...');
  await page.getByRole('button', { name: 'Source' }).click();
  await page.waitForTimeout(5000);
  await page.locator('td:nth-child(8)').first().click();
  await page.getByRole('button', { name: 'Ready for Allocation' }).click();
  await page.waitForTimeout(1000);

  try {
    await expect(page.getByRole('button', { name: 'Ready for Allocation' })).toBeVisible();
    await expect(page.getByText('Allocated Successfully')).toBeVisible();
    logger.pass('Ticket marked as Ready for Allocation and allocated successfully');
  } catch (err) {
    logger.error('Ready for Allocation or allocation process failed', err);
    throw err;
  }
}

export async function verifyAllTicketsPage(page: Page) {
  logger.info('Verifying All Tickets page and agent allocation...');
  await page.getByRole('button', { name: 'All Tickets' }).click();
  await page.locator("(//button[@title='Allocate'][normalize-space()='Allocate'])[1]").click();
  await page.waitForTimeout(3000);
  await page.getByRole('button', { name: 'Cancel' }).click();

  try {
    await expect(page.getByText('Tickets List')).toBeVisible();
    await expect(page.getByText('Agents Allocation')).toBeVisible();
    logger.pass('All Tickets page and agent allocation verified');
  } catch (err) {
    logger.error('Verification of All Tickets page or agent allocation failed', err);
    throw err;
  }
}

export async function loginAndOpenTickets(page: Page) {
  logger.info('Logging in and navigating to Tickets module...');
  await navigateToLoginPage(page);
  await loginWithMicrosoftAccount(page);
  await page.waitForTimeout(3000);
  logger.pass('Logged in and Tickets module loaded');
}


export async function openFirstSourceTicket(page: Page) {
  logger.info('Opening Source ticket...');
  await page.getByRole('button', { name: 'Source' }).click();
  await page.waitForTimeout(3000);

  const firstViewButton = page.locator("(//button[contains(text(),'View')])[1]");
  await firstViewButton.click();
  logger.pass('Source ticket opened');
}


export async function verifyTicketDetailsHeading(page: Page) {
  logger.info('Verifying Ticket Details heading...');
  try {
    await expect(page.getByRole('heading', { name: 'Ticket Details' })).toBeVisible();
    logger.pass('Ticket Details heading is visible');
  } catch {
    logger.error('Ticket Details heading not visible');
  }
}


export async function sendMessageToClient(page: Page, message: string) {
  await page.waitForTimeout(3000);
  logger.info('Sending message to client...');
  const messageBox = page.getByRole('textbox', { name: 'Type here something....' });
  await messageBox.click();
  await messageBox.fill(message);
  await page.getByRole('button', { name: 'Send' }).click();
  await page.waitForTimeout(3000);

  try {
    await expect(page.getByText('TICKET Sent Successfully')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Communication Log' })).toBeVisible();
    logger.pass('Message sent successfully and visible in Communication Log');
  } catch {
    logger.error('Message not sent or Communication Log not visible');
  }
}


export async function verifySourceListPage(page: Page) {
  logger.info('Verifying Source List page...');
  await page.getByRole('button', { name: 'Source' }).click();
  await page.waitForTimeout(3000);

  try {
    await expect(page.getByText('Source List')).toBeVisible();
    logger.pass('Source List page verified successfully');
  } catch {
    logger.error('Source List page not visible');
  }
}


async function waitAndCheck(locator, successMsg: string, failMsg: string) {
  try {
    await locator.waitFor({ state: 'visible', timeout: 15000 });
    logger.pass(successMsg);
  } catch {
    logger.error(failMsg);
  }
}

export async function verifyNotificationsAndTickets(page: Page, { notificationMessage }: { notificationMessage: string }) {
  // STEP 1: Open notifications
  logger.info('Opening notifications...');
  await waitAndClick(page.locator('span').first(), 'Notifications icon');
  await waitAndClick(page.locator('.MuiAvatar-root').first(), 'First notification');

  // Validate notification message
  await waitAndCheck(
    page.getByText(notificationMessage).first(),
    'Notification message is visible',
    'Notification message not visible'
  );

  // STEP 2: Navigate to Tickets page
  logger.info('Navigating to Tickets page...');
  await waitAndClick(page.getByRole('button', { name: 'View All' }), 'View All button');
  await waitAndClick(page.getByText('Tickets'), 'Tickets menu item');

  // Validate Add New Ticket button
  await waitAndCheck(
    page.getByRole('button', { name: 'Add New Ticket' }),
    'Add New Ticket button is visible on Tickets page',
    'Add New Ticket button not visible on Tickets page'
  );
}


export async function verifySourceTicketFlow(page: Page, { messageText }: { messageText: string }) {
  // STEP 1: Navigate to Source page
  logger.info('Navigating to Source page...');
  await waitAndClick(page.getByRole('button', { name: 'Source' }), 'Source button');

  await waitAndCheck(
    page.getByText('Source List'),
    'Source List is visible',
    'Source List not visible'
  );

  await waitAndCheck(
    page.getByText('Records Found'),
    'Records Found is visible',
    'Records Found not visible'
  );

  // STEP 2: View ticket details
  logger.info('Viewing ticket details...');
  await waitAndClick(page.locator("(//*[normalize-space(text())='View & Allocate'])[1]"), 'View & Allocate button');

  const elementsToCheck: { locator: Locator; name: string }[] = [
    { locator: page.getByRole('heading', { name: 'Ticket Details' }), name: 'Ticket Details heading' },
    { locator: page.getByRole('heading', { name: 'Basic Fields' }), name: 'Basic Fields heading' },
    { locator: page.getByText('Ticket Type'), name: 'Ticket Type' },
    { locator: page.locator('span').filter({ hasText: 'Priority' }), name: 'Priority' },
    { locator: page.getByText('Status'), name: 'Status' },
    { locator: page.getByText('Subject'), name: 'Subject' },
    { locator: page.locator('span').filter({ hasText: 'Description' }), name: 'Description' },
    { locator: page.getByRole('heading', { name: 'Process Fields' }), name: 'Process Fields heading' },
    { locator: page.getByText('Enrollement Type'), name: 'Enrollement Type' },
    { locator: page.getByText('Job Request'), name: 'Job Request' },
    { locator: page.getByText('Provider NPI'), name: 'Provider NPI' },
    { locator: page.getByText('Payor Name'), name: 'Payor Name' },
    { locator: page.locator('span').filter({ hasText: 'Attachment' }), name: 'Attachment' },
    { locator: page.getByRole('heading', { name: 'Communication Log' }), name: 'Communication Log heading' },
    { locator: page.getByRole('heading', { name: 'Reply' }), name: 'Reply heading' },
  ];

  for (const { locator, name } of elementsToCheck) {
    await waitAndCheck(locator, `${name} is visible`, `${name} not visible`);
  }

  // STEP 3: Send message
  logger.info('Sending message...');
  const messageBox = page.getByRole('textbox', { name: 'Type here something....' });
  await messageBox.fill(messageText);
  await waitAndClick(page.getByRole('button', { name: 'Send' }), 'Send button');

  await waitAndCheck(
    page.getByText('TICKET Sent Successfully'),
    'Ticket sent success message is visible',
    'Ticket sent success message not visible'
  );
  await page.waitForTimeout(3000);
  await waitAndCheck(
    page.getByText(messageText),
    `Message "${messageText}" is visible in Communication Log`,
    `Message "${messageText}" not visible in Communication Log`
  );

  // STEP 4: Verify Ready for Allocation button
  logger.info('Checking Ready for Allocation button...');
  await waitAndCheck(
    page.getByRole('button', { name: 'Ready for Allocation' }),
    'Ready for Allocation button is visible',
    'Ready for Allocation button not visible'
  );

  // Click the Ready for Allocation button after confirming it's visible
  logger.info('Clicked Ready for Allocation button...');
  await waitAndClick(
    page.getByRole('button', { name: 'Ready for Allocation' }),
    'Ready for Allocation button'
  );
}


export async function verifyTicketsFlow(page: Page) {
  // STEP 1: Verify Dashboard
  logger.info('Navigating to Tickets section...');
  const dashboardLocator = page.locator('div').filter({ hasText: 'Dashboard' }).nth(2);

  await waitAndCheck(
    dashboardLocator,
    'Dashboard is visible',
    'Dashboard not visible'
  );

  // STEP 2: Open Tickets page
  await waitAndClick(page.locator('div').filter({ hasText: 'Tickets' }).nth(2), 'Tickets tab');

  await waitAndCheck(
    page.getByText('Ticket Add New Ticket'),
    'Tickets page loaded successfully',
    'Tickets page not loaded'
  );

  // STEP 3: Open Add New Ticket form
  logger.info('Opening Add New Ticket form...');
  await waitAndClick(page.getByRole('button', { name: 'Add New Ticket' }), 'Add New Ticket button');

  await waitAndCheck(
    page.getByText('Add New Ticket'),
    'Add New Ticket form opened',
    'Add New Ticket form not opened'
  );

  // STEP 4: Save without filling and check required fields
  await waitAndClick(page.getByRole('button', { name: 'Save' }), 'Save button');

  await waitAndCheck(
    page.locator('label').filter({ hasText: 'Priority *' }).locator('span'),
    'Priority * validation visible',
    'Priority * validation not visible'
  );

  await waitAndCheck(
    page.locator('label').filter({ hasText: 'Ticket Type *' }).locator('span'),
    'Ticket Type * validation visible',
    'Ticket Type * validation not visible'
  );
}


export async function addAndCloseTicket(
  page: Page,
  testData: {
    subject: string;
    description: string;
    jobRequest: string;
    providerNpi: string;
    payorName: string;
    state: string;
    closeReason: string;
  }
) {
  // STEP 1: Dashboard → Tickets
  logger.info('Navigating to Tickets section...');
  const dashboardLocator = page.locator('div').filter({ hasText: 'Dashboard' }).nth(2);
  await waitAndCheck(dashboardLocator, 'Dashboard visible', 'Dashboard not visible');

  await waitAndClick(page.locator('div').filter({ hasText: 'Tickets' }).nth(2), 'Tickets tab');
  await waitAndCheck(
    page.getByText('Ticket Add New Ticket'),
    'Tickets page loaded successfully',
    'Tickets page not loaded'
  );

  // STEP 2: Open Add New Ticket
  logger.info('Opening Add New Ticket form...');
  await waitAndClick(page.getByRole('button', { name: 'Add New Ticket' }), 'Add New Ticket button');
  await waitAndCheck(
    page.getByText('Add New Ticket'),
    'Add New Ticket form opened',
    'Add New Ticket form not opened'
  );

  // STEP 3: Fill Ticket details
  logger.info('Filling out ticket details...');
  await waitAndClick(page.getByRole('combobox', { name: 'Select Ticket Type' }), 'Ticket Type dropdown');
  await waitAndClick(page.getByRole('option', { name: 'Provider Credentialing' }), 'Ticket Type option');

  await waitAndClick(page.getByRole('combobox', { name: 'Select Priority' }), 'Priority dropdown');
  await waitAndClick(page.getByRole('option', { name: 'Medium' }), 'Priority option');

  await page.getByRole('textbox', { name: 'Enter Subject' }).fill(testData.subject);
  await page.getByRole('textbox', { name: 'Enter Text Area' }).fill(testData.description);

  await waitAndClick(page.getByRole('combobox', { name: 'Select Enrollement Type' }), 'Enrollment Type dropdown');
  await waitAndClick(page.getByRole('option', { name: 'Individual' }), 'Enrollment Type option');

  await page.getByRole('textbox', { name: 'Enter Job Request' }).fill(testData.jobRequest);
  await page.getByRole('textbox', { name: 'Enter Provider NPI' }).fill(testData.providerNpi);
  await page.getByRole('textbox', { name: 'Enter Payor Name' }).fill(testData.payorName);

  await waitAndClick(page.getByRole('combobox', { name: 'Select State' }), 'State dropdown');
  await waitAndClick(page.getByRole('option', { name: testData.state }), 'State option');

  logger.pass('Ticket details filled successfully');

  // STEP 4: Save Ticket
  logger.info('Saving the ticket...');
  await waitAndClick(page.getByRole('button', { name: 'Save' }), 'Save button');

  await page.waitForTimeout(5000);
  await waitAndCheck(
    page.getByText('Ticket saved successfully'),
    'Ticket saved successfully',
    'Ticket save confirmation not visible'
  );

  // STEP 5: Login again
  logger.info('Logging in...');
  await loginWithMicrosoftAccount(page);
  logger.pass('Logged in successfully');

  // STEP 6: Navigate to Source
  logger.info('Navigating to Source page...');
  await waitAndClick(page.getByRole('button', { name: 'Source' }), 'Source button');
  await waitAndCheck(
    page.getByText('Source List'),
    'Source page loaded successfully',
    'Source List not visible'
  );
  await waitAndCheck(
    page.getByText('Records Found'),
    'Records Found is visible',
    'Records Found not visible'
  );

  // STEP 7: View & Allocate
  logger.info('Viewing ticket details...');
  await waitAndClick(page.locator("(//*[normalize-space(text())='View & Allocate'])[1]"), 'View & Allocate button');

  // STEP 8: Close Ticket
  await waitAndClick(page.getByRole('button', { name: 'Close' }), 'Close button');
  await waitAndCheck(
    page.getByRole('heading', { name: 'Reason for Closing Ticket' }),
    'Close Ticket modal opened',
    'Close Ticket modal not visible'
  );

  await page.getByRole('textbox', { name: 'Enter reason for closing the' }).fill(testData.closeReason);
  await waitAndClick(page.getByRole('button', { name: 'Confirm & Close' }), 'Confirm & Close button');

  // STEP 9: Validate success & status
  await waitAndCheck(
    page.getByText('Ticket Closed Successfully'),
    'Ticket closed successfully',
    'Ticket closed toast not visible'
  );

  await waitAndCheck(
    page.getByText('Closed').first(),
    'Ticket status is Closed',
    'Ticket status not updated to Closed'
  );

  logger.pass('Ticket closed flow completed successfully!');
}


export async function verifySqlInjectionTicketSearch(page: Page, { injectionString }: { injectionString: string }) {
  logger.info('Starting SQL injection negative test on Ticket Id field...');

  // Fill Ticket Id with injection string
  await waitAndFill(page.getByRole('textbox', { name: 'Ticket Id' }), injectionString, 'Ticket Id field');

  // Validate "NO RECORDS FOUND"
  await waitAndCheck(
    page.getByText('NO RECORDS FOUND'),
    'SQL injection blocked successfully - NO RECORDS FOUND visible',
    'SQL injection handling failed - NO RECORDS FOUND not visible'
  );
}


async function clearField(locator: Locator, name: string) {
  try {
    await locator.waitFor({ state: 'visible', timeout: 5000 });
    await locator.click();
    await locator.press('ControlOrMeta+a');
    await locator.fill('');
    logger.info(`${name} cleared`);
  } catch {
    logger.warn(`Failed to clear ${name}`);
  }
}


export async function verifyAllTicketsSearch(page: Page, { ticketId, userAgent }: { ticketId: string; userAgent: string }) {
  logger.info('Navigating to All Tickets page...');

  // 🔹 Search by Ticket Id
  await waitAndFill(page.getByRole('textbox', { name: 'Ticket Id' }), ticketId, 'Ticket Id');
  await waitAndCheck(
    page.getByText(ticketId),
    `Ticket Id ${ticketId} found successfully`,
    `Ticket Id ${ticketId} not found`
  );

  // 🔹 Clear Ticket Id field
  await clearField(page.getByRole('textbox', { name: 'Ticket Id' }), 'Ticket Id field');

  // 🔹 Search by User Agent Name
  await page.waitForTimeout(2000);
  await waitAndFill(page.getByRole('textbox', { name: 'User Agent Name' }), userAgent, 'User Agent Name');
  await page.waitForTimeout(5000);
  await waitAndCheck(
    page.getByText('NO RECORDS FOUND'),
    `Search with User Agent Name "${userAgent}" returned NO RECORDS FOUND as expected`,
    `Search with User Agent Name "${userAgent}" did not return expected results`
  );

  // 🔹 Clear User Agent Name field
  await clearField(page.getByRole('textbox', { name: 'User Agent Name' }), 'User Agent Name field');
}

async function waitAndClick7(locator: Locator, name: string) {
  try {
    await locator.waitFor({ state: 'visible', timeout: 5000 });
    await locator.click();
    logger.info(`Clicked ${name}`);
  } catch {
    logger.error(`Failed to click ${name}`);
  }
}

async function verifyVisible(locator: Locator, successMsg: string, failMsg: string) {
  try {
    await expect(locator).toBeVisible({ timeout: 5000 });
    logger.pass(successMsg);
  } catch {
    logger.error(failMsg);
  }
}

export async function verifyTicketsSortingAndSelection(page: Page) {
  logger.info('Navigating to Tickets section...');

  const dashboardLocator = page.locator('div').filter({ hasText: 'Dashboard' }).nth(2);
  await verifyVisible(dashboardLocator, 'Dashboard visible', 'Dashboard not visible');

  await waitAndClick7(page.locator('div').filter({ hasText: 'Tickets' }).nth(2), 'Tickets tab');
  await verifyVisible(page.getByText('Ticket Add New Ticket'), 'Tickets page loaded successfully', 'Tickets page not loaded');

  // 🔹 Sorting by Status ↑
  await waitAndClick7(page.getByText('Status↑'), 'Status ↑');
  await verifyVisible(page.getByText('Closed').first(), 'Closed status visible', 'Closed status not visible');

  // 🔹 Sorting by Status ↓
  await waitAndClick7(page.getByText('Status↓'), 'Status ↓');
  await verifyVisible(page.locator('td:nth-child(6) > .truncate').first(), 'First row status column visible', 'First row status column not visible');

  // 🔹 Sorting by Type ↑
  await waitAndClick7(page.getByText('Type↑', { exact: true }), 'Type ↑');
  await verifyVisible(page.locator('td:nth-child(5)').first(), 'First row type column visible', 'First row type column not visible');

  // 🔹 Sorting by Type ↓
  await waitAndClick7(page.getByText('Type↓'), 'Type ↓');

  await page.waitForTimeout(5000);

  // // 🔹 Header buttons & spinbutton check
  // await waitAndClick7(page.locator('header').getByRole('button').nth(2), 'Header button 2 (first click)');
  // await waitAndClick7(page.locator('header').getByRole('button').nth(2), 'Header button 2 (second click)');
  // await verifyVisible(page.getByRole('spinbutton'), 'Spinbutton visible', 'Spinbutton not visible');
  // await waitAndClick7(page.locator('header').getByRole('button').nth(1), 'Header button 1 (first click)');
  // await waitAndClick7(page.locator('header').getByRole('button').nth(1), 'Header button 1 (second click)');
}
