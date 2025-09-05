import test from "@playwright/test";
import { loginWithMicrosoft, loginWithMicrosoftAnotherAccount, navigateToLoginPage, selectOrganizationProcess, staySignedIn } from "utils/AgentPortal_utils/authUtils";
import { verifyTicketsButtonsPresence } from "utils/global_utils";
 
test.describe('Process Settings', () => {
 
  test.beforeEach(async ({ page }) => {
    await navigateToLoginPage(page);
    await loginWithMicrosoft(page, 'asprcmtesting1@twilightitsolutions.com', 'SmartWork@123');
    await staySignedIn(page);
 
  })
 
  test('ADM_TC_01, 03: Ensure Admin/Sub Admin can choose whether logging in as Operation or Audit team', async ({ page }) => {
 
    await selectOrganizationProcess(
      page,
      'Acme Technologies Pvt. Ltd.',
      'MedCare Health Services',
      'Provider Credentialing',
      'Operation'
    );
 
  });
 
 
  test('ADM_TC_02: Ensure Admin/Sub Admin can view only tickets in ticket module', async ({ page }) => {
    await selectOrganizationProcess(
      page,
      'Acme Technologies Pvt. Ltd.',
      'MedCare Health Services',
      'Provider Credentialing',
      'Operation'
    );
  await verifyTicketsButtonsPresence(page, [
          'All Tickets',
          'Exceptions',
          'Completed',
          'Source',
          'Import'
        ]);
 
  });
 
    test('ADM_TC_04: Ensure that when Audit team role is chosen, ticket list is visible', async ({ page }) => {
    await selectOrganizationProcess(
      page,
      'Acme Technologies Pvt. Ltd.',
      'MedCare Health Services',
      'Provider Credentialing',
      'Qc'
    );
  await verifyTicketsButtonsPresence(page, [
          'All Tickets',
          'Exceptions',
          'Completed',
          'Source',
          'Import'
        ]);
  });
 
});