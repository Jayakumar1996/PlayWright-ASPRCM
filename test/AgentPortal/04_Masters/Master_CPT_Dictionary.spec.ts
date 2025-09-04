import { test, expect, Page } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import { clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { addDiagnosisCode, addCPTEntry, verifyDiagnosisDescription, editCptDictionary, deleteCPTDictionary, addCPTEntryDblClick } from 'utils/AgentPortal_utils/Masters_utils/cpt_utils';
import { clickAddButtonIfVisible } from 'utils/AgentPortal_utils/UserManagement_utils/org_rolesAndManagements_utils';
import { clickIfVisible, saveAndClose, searchAndVerifyNoRecordsByCell, selectRowsPerPage, verifySingleOccurrence } from 'utils/global_utils';
import logger from 'utils/logger';

test.describe('CPT Dictionary', () => {

  test.beforeEach(async ({ page }) => {

    await test.step('Login into application', async () => {
      logger.info('Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
      await clickIfVisible(page, 'Masters');
    });

  });

  test('CPT_TC_01: Verify successful login via Microsoft SSO and navigation to the CPT Dictionary page under the Masters menu.', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');

  })

  test('CPT_TC_02, 16: Validate that clicking “Add New CPT Dictionary” opens the CPT form with all mandatory fields visible, Verify Save & Create behavior without mandatory fields', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await clickAddButtonIfVisible(page, 'Add New CPT Dictionary');
    await saveAndClose(page);
    logger.pass("Successfully verified the mandatory fields")
  })

  test('CPT_TC_05, 09: Verify Add New Diagnosis Code When Dropdown Is Empty, verify that a user can successfully add a new CPT dictionary entry by filling all mandatory and optional fields.', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await clickAddButtonIfVisible(page, 'Add New CPT Dictionary');

    await addDiagnosisCode(page);  
    await addCPTEntry(page);
  })

  test('CPT_TC_13: Verify Search Functionality in Grid', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');

    await verifyDiagnosisDescription(page, "Test Diagnosis Code Description");
  })


  test('CPT_TC_15: Verify negative search scenario with invalid/special characters', async ({ page }) => {

    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await searchAndVerifyNoRecordsByCell(page, 'Diagnosis Code Description', ':-');
  })


  test('CPT_TC_10: To verify Edit Existing CPT Dictionary Entry', async ({ page }) => {

    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await editCptDictionary(page, "3 Units", "15 Minutes", "45");

  })

  test('CPT_TC_11: To verify Delete CPT Dictionary Entry', async ({ page }) => {

    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await deleteCPTDictionary(page);
  })


  test('CPT_TC_17: Verify system prevents duplicate submissions on quick double Save click', async ({ page }) => {
    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await clickAddButtonIfVisible(page, 'Add New CPT Dictionary');

    await addDiagnosisCode(page);  
    await addCPTEntryDblClick(page);
    await verifySingleOccurrence(page, 'Genetic diseases');
    await deleteCPTDictionary(page);

  })


  test('CPT_TC_18: To verify Delete CPT Dictionary Entry', async ({ page }) => {

    await clickLinkIfVisible(page, 'provider CPT Dictionary');
    await deleteCPTDictionary(page);
});

});

