import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { openAgentsAllocationModal, allocateTicket, navigateToProviderCredentialStepper1, selectEnrollmentTypeAndVerifyProviderInfo, selectEnrollmentTypeAndVerifyProviderInfoVisibility, handleGroupEnrollmentDetails, fillProviderInformation, selectPayorState, selectFirstPayerOption } from 'utils/AgentPortal_utils/Tickets_utils/tickets_utils';

test.describe('Allocations', () => {

  test('TC_ATO_007: Verify Manager can allocate tickets to himself/supervisors/agents; Supervisor can allocate tickets to himself/agents under him.', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      logger.info('Logging in with Microsoft account...');
      await loginWithMicrosoftAccount(page);
    });

    await openAgentsAllocationModal(page);
    await allocateTicket(page, 'Supervisor asprcmtesting4@');

  });


  test('TC_Provid_Cred_001,002,003: Verify user can navigate to Provider Credential Stepper 1 screen from allocated tickets.', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      logger.info('Logging in with Microsoft account...');
      await loginWithMicrosoftAccount(page);
    });

    await navigateToProviderCredentialStepper1(page);


  });

  test('TC_Provid_Cred_004: Verify Provider Information section is visible when Enrollment Type = Individual.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);
    });

    await selectEnrollmentTypeAndVerifyProviderInfo(page, 'Individual');


  });


  test('TC_Provid_Cred_005, 006: Verify Provider Information section is hidden when Enrollment Type = Group.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });
    await selectEnrollmentTypeAndVerifyProviderInfoVisibility(page, 'Group', false);
  });


  test('TC_Provid_Cred_007, 008, 009: Verify Group Name is auto-filled after selecting Group NPI.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });

    await handleGroupEnrollmentDetails(page, '1234567890', 'Arizona', '1234 Main Street, Suite 200');


  });


  test('TC_Provid_Cred_010, 011, 012: Verify provider details are auto-filled after selecting Provider NPI.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });
    await page.getByRole('combobox', { name: 'Select Enrollement Type' }).click();
    await page.getByRole('option', { name: 'Individual' }).click();
    
    await fillProviderInformation(page, '64565465', '6464', 'Texas');
  });

  test('TC_Provid_Cred_013, 014:Verify Payor Name autocomplete lists payors from Payor Master and verify Payor State dropdown lists all states after Payor selection.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });
    await selectFirstPayerOption(page);
    await selectPayorState(page, 'Texas');
  });

});