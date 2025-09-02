import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test.describe('Organization Management', () => {

    test.beforeEach(async ({ page }) => {
        logger.info('Logging in with Microsoft Account');
        await loginWithMicrosoftAccount(page);
    });

    test('Org_TC_15 - Ensure system restricts deletion if linked sub-organizations exist', async ({ page }) => {

    })

    test('SUB_ORG_TC_05 - Validate that a Sub-Organization can be deleted successfully and is no longer listed in the Sub-Organization grid.', async ({ page }) => {

    })

});