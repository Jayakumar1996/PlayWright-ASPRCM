import { test, expect } from '@playwright/test';
import { loginWithMicrosoft, loginWithMicrosoftAccount, loginWithMicrosoftAnotherAccount, logoutUser, navigateToLoginPage, selectOrganizationProcess } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickLinkIfVisible, selectDropdownOption } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { openSubOrganizationList } from 'utils/AgentPortal_utils/Organization_utils/sub_organization_utils';
import { clickIfVisible, clickEditButton } from 'utils/global_utils';
import { assignConflictingRoles, assignManagerSupervisor, assignProcessRoles, AuditRolesUtils, AuditRolesUtils1, deleteAssignedUserByXPath, ProcessSettingsUtils, RoleAssignmentUtils, RoleAssignmentUtils1, toggleDisableUtils } from 'utils/AgentPortal_utils/Organization_utils/processSettings_utils';

test.describe('Process Settings', () => {

  test.beforeEach(async ({ page }) => {
    logger.info('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
    await clickIfVisible(page, 'Organizations');
    await clickEditButton(page, "Sunrise Dental Care Sunrise");
    await openSubOrganizationList(page);
    await clickEditButton(page, "Horizon Family Clinic, LLC");
    await clickLinkIfVisible(page, 'Process Settings');
  });

  test('PS_TC_01, 02: To verify that unique users can be successfully added in both Operation and Audit sections under Process Settings for the roles of Manager, Supervisor, and Agent.', async ({ page }) => {
    await assignProcessRoles(page, {
      operationRoles: ['Manager (E-01)', 'Supervisor (E-02)', 'Agent (E-03)'],
      auditRoles: ['QC Manager (E-06)', 'QC Supervisor (E-07)', 'QC Agent (E-08)']
    });

  })

  test('PS_TC_03: Verify that same user cannot be Manager and Supervisor in the same process – system must block this conflicting assignment.', async ({ page }) => {
    const testData = {
      managerRole: "Manager (E-01)",
      conflictingRole: "Manager (E-01)",
      user: "Viknesh (AK74)"
    };

    await assignConflictingRoles(page, testData);

  });

  test('PS_TC_04: Verify that same user can be assigned as Manager and Supervisor multiple times if business rule allows duplicate Manager and Supervisor assignments.', async ({ page }) => {

    const testData = {
      managerRole: "Manager (E-01)",
      supervisorRole: "Supervisor (E-02)",
      user: "Viknesh (AK74)",
    };

    await assignManagerSupervisor(page, testData);

  });

  test('PS_TC_06, 07: Verify that same user cannot be assigned as Agent multiple times – ensure duplicate Agent assignment is blocked.', async ({ page }) => {
    const roleUtils = new RoleAssignmentUtils(page);

    // Test data (can be moved to JSON or Excel later)
    const rolesData = [
      { role: 'Manager (E-01)', index: 0 },
      { role: 'Supervisor (E-02)', index: 1 }
    ];
    const duplicateAgent = 'Agent (E-03)';

    // === Step 1: Open Assignment ===
    await test.step('Open Operation Roles Assignment', async () => {
      await roleUtils.openOperationRolesAssignment();
    });

    // === Step 2: Assign Manager & Supervisor ===
    await test.step('Assign Manager and Supervisor', async () => {
      for (const role of rolesData) {
        await roleUtils.assignRoles(role);
      }
    });

    // === Step 3: Assign duplicate Agent ===
    await test.step('Assign duplicate Agent', async () => {
      await roleUtils.assignDuplicateAgent(duplicateAgent);
    });

    // === Step 4: Submit and validate ===
    await test.step('Submit and validate duplicate Agent block', async () => {
      await roleUtils.submitAndValidateDuplicateBlock();
    });

  });

  test('PS_TC_08, 05: Prevent Supervisor from being assigned to multiple Managers in Operations – verify if supervisor linkage is exclusive.', async ({ page }) => {

    const utils = new RoleAssignmentUtils1(page);

    // 🔹 Test Data (Dynamic)
    const testData = {
      manager: "kamesh (A76)",
      supervisor: "Supervisor (E-02)",
      user: "Vasantht (A54)",
    };

    // Steps
    await utils.openOperationRolesAssignment();
    await utils.assignManager(testData.manager);
    await utils.assignSupervisor(testData.supervisor);
    await utils.assignUserForSupervisor(testData.user);
    await utils.submitAndValidateSupervisorExclusivity();

  });

  test('PS_TC_09: Verify that Agent cannot be duplicated across Operations and Audit categories if cross-category duplication is restricted.', async ({ page }) => {

    const testData = {
      qcManager: "QC Manager (E-06)",
      qcSupervisor: "QC Supervisor (E-07)",
      agent: "Agent (E-03)",
      expectedWarning: "User is already assigned in",
    };
    const auditUtils = new AuditRolesUtils(page);

    await test.step("Verify Audit Roles heading", async () => {
      await auditUtils.verifyAuditRolesHeading();
    });

    await test.step("Open Audit Roles Assignment", async () => {
      await auditUtils.openAuditRolesAssignment();
    });

    await test.step("Assign QC Manager, Supervisor, and Agent", async () => {
      await auditUtils.assignAuditRoles(
        testData.qcManager,
        testData.qcSupervisor,
        testData.agent
      );
    });

    await test.step("Submit and verify duplicate warning", async () => {
      await auditUtils.submitAndVerifyDuplicateWarning(testData.expectedWarning);
    });

  });

  test('PS_TC_10: Attempt to assign same user as Manager, Supervisor in Operations and as QcManager, QcSupervisor in Audit – check cross-process assignment restriction.', async ({ page }) => {

    const auditUtils = new AuditRolesUtils1(page);

    // Test data (dynamic)
    const testData = {
      manager: "Manager (E-01)",
      supervisor: "Supervisor (E-02)",
      crossProcessUser: "Vasantht (A54)",
      expectedWarning: "User is already assigned in",
    };

    // Test steps
    await test.step("Open Audit Roles Assignment", async () => {
      await auditUtils.openAuditRolesAssignment();
    });

    await test.step("Assign Manager, Supervisor, and Cross-Process User", async () => {
      await auditUtils.assignRoles(testData.manager, testData.supervisor, testData.crossProcessUser);
    });

    await test.step("Submit and Verify Cross-Process Assignment Restriction", async () => {
      await auditUtils.submitAndVerifyWarning(testData.expectedWarning);
    });

  });


  test('PS_TC_11: Verify that when a user tries to delete their own assigned process in Process Settings, the system throws an appropriate error message', async ({ page }) => {

    const utils = new ProcessSettingsUtils(page);

    // Test data (dynamic input)
    const testData = {
      roleRow: "Manager (E-01) Supervisor (E-02) Agent (E-03)",
    };

    // Run step
    await utils.attemptToDeleteOwnRole(testData.roleRow);

  });

  test('PS_TC_12, ADM_TC_05: Verify that the user can disable the Provider Credentialing setting for a Sub-organisation.', async ({ page }) => {
    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');
    //login as Admin
    await navigateToLoginPage(page);
    await loginWithMicrosoftAnotherAccount(page, 'asprcmtesting1@twilightitsolutions.com', 'SmartWork@123');
    await selectOrganizationProcess(
      page,
      'Acme Technologies Pvt. Ltd.',
      'MedCare Health Services',
      'Provider Credentialing',
      'Operation'
    );
    await clickIfVisible(page, 'Organizations');
    await clickEditButton(page, "Sunrise Dental Care Sunrise");
    await openSubOrganizationList(page);
    await clickEditButton(page, "Horizon Family Clinic, LLC");
    await clickLinkIfVisible(page, 'Process Settings');

    //delete the assigned user
    // await deleteAssignedUser(page, 'Manager (E-01) Supervisor (E-02) Agent (E-03)');
  await deleteAssignedUserByXPath(page,'(//button[@class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorError MuiIconButton-sizeMedium css-10bu4wu"])[1]');
  await deleteAssignedUserByXPath(page,'(//button[@class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorError MuiIconButton-sizeMedium css-10bu4wu"])[2]');
  // await deleteAssignedUserByXPath(page,'(//button[@class="MuiButtonBase-root MuiIconButton-root MuiIconButton-colorError MuiIconButton-sizeMedium css-10bu4wu"])[3]');

    const utils = new toggleDisableUtils(page);

    await utils.disableProcessSettings();
  })
})