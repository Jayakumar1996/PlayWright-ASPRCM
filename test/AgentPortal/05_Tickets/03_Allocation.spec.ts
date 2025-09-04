import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { openAgentsAllocationModal, allocateTicket, navigateToProviderCredentialStepper1, selectEnrollmentTypeAndVerifyProviderInfo, selectEnrollmentTypeAndVerifyProviderInfoVisibility, handleGroupEnrollmentDetails, fillProviderInformation, selectPayorState } from 'utils/AgentPortal_utils/Tickets_utils/tickets_utils';

test.describe('Allocations', () => {

  test('01_Verify Manager can allocate tickets to himself/supervisors/agents; Supervisor can allocate tickets to himself/agents under him.', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      logger.info('Logging in with Microsoft account...');
      await loginWithMicrosoftAccount(page);
    });

    await openAgentsAllocationModal(page);
    await allocateTicket(page, 'Supervisor asprcmtesting4@');

  });


  test('02_Verify user can navigate to Provider Credential Stepper 1 screen from allocated tickets.', async ({ page }) => {

    await test.step('Login and navigate to organizations', async () => {
      logger.info('Logging in with Microsoft account...');
      await loginWithMicrosoftAccount(page);
    });

    await navigateToProviderCredentialStepper1(page);


  });

  test('03_Verify Provider Information section is visible when Enrollment Type = Individual.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);
    });

    await selectEnrollmentTypeAndVerifyProviderInfo(page, 'Individual');


  });


  test('04_Verify Provider Information section is hidden when Enrollment Type = Group.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });
    await selectEnrollmentTypeAndVerifyProviderInfoVisibility(page, 'Group', false);
  });


  test('05_Verify Group Name is auto-filled after selecting Group NPI.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });

    await handleGroupEnrollmentDetails(page, '1234567890', 'Arizona', 'Main Street, Suite 200');


  });


  test('06_Verify provider details are auto-filled after selecting Provider NPI.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });
    await fillProviderInformation(page, '64565465', '6464', 'Texas');
  });

  test('07_Verify Payor Name autocomplete lists payors from Payor Master and verify Payor State dropdown lists all states after Payor selection.', async ({ page }) => {

    await test.step('Login and navigate to allocated ticket Process', async () => {
      logger.info('🔐 Logging in with Microsoft account and opening Process...');
      await loginWithMicrosoftAccount(page);
      await navigateToProviderCredentialStepper1(page);

    });
    await selectPayorState(page, 'Texas');
  });


});