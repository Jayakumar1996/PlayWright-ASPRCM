import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickIfVisible, searchAndVerify, verifySuccessMessage } from 'utils/global_utils';
import { deleteClient, deleteClientClickCancel, verifyDeletedClient } from 'utils/AgentPortal_utils/Organization_utils/organization-utils';

test.describe('Organization Management', () => {

  test.beforeEach(async ({ page }) => {
    logger.info('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
  });

  test('Org_TC_04 - Verify that an organization can be deleted successfully and that the deleted entry is removed from the Organization grid list.', async ({ page }) => {
    await test.step('Navigate to Organizations and open Add New form', async () => {
      await clickIfVisible(page, 'Organizations');
    });
    //search for data is present
    await searchAndVerify(page, "Client Name", "Sunrise Dental Care");
    await deleteClientClickCancel(page, "Sunrise Dental Care Sunrise", logger);
    await searchAndVerify(page, "Client Name", "Sunrise Dental Care");
    
    await deleteClient(page, "Sunrise Dental Care Sunrise", logger);
    await verifySuccessMessage(page, 'Client deleted successfully.');
    const clientName = 'Sunrise Dental Care';
    // Verify deleted client it no longer appears in the grid
    await verifyDeletedClient(page, clientName);

  });
});