import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { openSubOrganizationList } from 'utils/AgentPortal_utils/Organization_utils/sub_organization_utils';
import { clickIfVisible, clickEditButton } from 'utils/global_utils';

test.describe('Organization Settings tests', () => {

  test.beforeEach(async ({ page }) => {
    console.log('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
    await clickIfVisible(page, 'Organizations');
    await clickEditButton(page, "Sunrise Dental Care Sunrise");
    await openSubOrganizationList(page);
    await clickEditButton(page, "Horizon Family Clinic, LLC");
    await page.getByRole('link', { name: 'Settings', exact: true }).click();
  });

    test('TC_ORGSET_001, 05: Verify adding new Org/Sub-Org user', async ({ page }) => {
    })

      test('TC_ORGSET_002: Verify editing Org/Sub-Org user details', async ({ page }) => {
    })
    
      test('TC_ORGSET_003: Verify deleting Org/Sub-Org user', async ({ page }) => {
    })

      test('TC_ORGSET_006: Verify enabling login access allows org/Sub-Org users to log in', async ({ page }) => {
    })

      test('TC_ORGSET_007: Verify disabling login access restricts Org/Sub-Org user login', async ({ page }) => {
    })
      test('TC_ORGSET_008: Verify profile edit access is allowed when enabled', async ({ page }) => {
    })
      test('TC_ORGSET_009: Verify profile edit access is restricted when disabled', async ({ page }) => {
    })

      test('TC_ORGSET_010: Verify profile edit access expires after expiry date', async ({ page }) => {
    })


   });