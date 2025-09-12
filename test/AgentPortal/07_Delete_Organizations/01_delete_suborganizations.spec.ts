import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickEditButton, clickIfVisible, searchAndValidate, searchAndVerify, searchAndVerifyNoRecords } from 'utils/global_utils';
import { openSubOrganizationList } from 'utils/AgentPortal_utils/Organization_utils/sub_organization_utils';
import { deleteClientErrorMessage, deleteSubClient } from 'utils/AgentPortal_utils/Organization_utils/organization-utils';

test.describe('Organization Management', () => {

    test.beforeEach(async ({ page }) => {
        logger.info('Logging in with Microsoft Account');
        await loginWithMicrosoftAccount(page);
    });


    test('Org_TC_14 - Ensure that the system restricts deletion of an organization if linked sub-organizations exist.', async ({ page }) => {
        await test.step('Navigate to Organizations and open Add New form', async () => {
            await clickIfVisible(page, 'Organizations');
        });
        await searchAndVerify(page, "Client Name", "Sunrise Dental Care");
        await deleteClientErrorMessage(page, "Sunrise Dental Care Sunrise");

    });


    test('SUB_ORG_TC_05 - Validate that a Sub-Organization can be deleted successfully and is no longer listed in the Sub-Organization grid.', async ({ page }) => {
        await test.step('Navigate to Organizations and open Add New form', async () => {
            await clickIfVisible(page, 'Organizations');
        });
        await clickEditButton(page, "Sunrise Dental Care Sunrise");
        await openSubOrganizationList(page);
        await searchAndValidate(page, "Client Name", "Horizon Family Clinic, LLC", 0);
        const clientName = 'undefined'; // replace with actual client name
        await deleteSubClient(page, clientName);
        await searchAndVerifyNoRecords(page, "Client Name", "Horizon Family Clinic, LLC");
    })

})



