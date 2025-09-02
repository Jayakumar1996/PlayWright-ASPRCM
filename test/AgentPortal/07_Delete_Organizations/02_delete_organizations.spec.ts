import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test.describe('Organization Management', () => {

  test.beforeEach(async ({ page }) => {
    logger.info('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
  });

  
   test('Org_TC_04 - Verify that an organization can be deleted successfully and that the deleted entry is removed from the Organization grid list.', async ({ page }) => {
  
    })

  });