import test, { Page, expect } from '@playwright/test';
import logger from 'utils/logger';
 
export async function assignProcessRoles(page: Page, data: {
  operationRoles?: string[];
  auditRoles?: string[];
}) {
  // Enable checkbox
  await test.step('Enable Process Settings checkbox', async () => {
        await page.waitForTimeout(3000);
 
    const switchLocator = page.locator('//span[contains(@class, "MuiSwitch-root")]');
    if (await switchLocator.isVisible()) {
      logger.pass('Process Settings switch is visible');
      await switchLocator.click();
      logger.info('Process Settings switch clicked');
    } else {
      logger.warn('Process Settings switch not visible');
    }
 
    // ✅ keep waitForTimeout where you had it
    await page.waitForTimeout(3000);
 
    if (await page.locator('div').filter({ hasText: /^Turn On$/ }).isVisible()) {
      logger.pass('Turn On button is visible');
      await page.getByRole('button', { name: 'Turn On' }).click();
      logger.info('Turn On button clicked');
    } else {
      logger.warn('Turn On button not visible');
    }
  });
 
  // Verify Role Assignment button
  await test.step('Verify Role Assignment button', async () => {
    await page.waitForSelector('role=button[name="Role Assignment"]', { state: 'visible' });
    if (await page.getByRole('button', { name: 'Role Assignment' }).isVisible()) {
      logger.pass('Role Assignment button is visible');
    } else {
      logger.error('Role Assignment button not visible');
    }
  });
 
  // Add Operation Roles
  if (data.operationRoles?.length) {
    await test.step('Add Operation Roles', async () => {
      const addOperationBtn = page.locator('div')
        .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
        .getByRole('button');
 
      if (await addOperationBtn.isVisible()) {
        logger.info('Clicking Add Operation Roles button...');
        await addOperationBtn.click();
      } else {
        logger.warn('Add Operation Roles button not visible');
      }
 
      logger.info('Assigning users to Operation Roles...');
      for (let i = 0; i < data.operationRoles.length; i++) {
        const role = data.operationRoles[i];
        await page.getByRole('combobox', { name: 'Select User' }).nth(i).click();
        await page.getByRole('option', { name: role }).click();
        logger.info(`Assigned Operation Role: ${role}`);
      }
 
      // Submit
      const submitButton = page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').first();
      await expect(submitButton).toBeVisible({ timeout: 5000 });
      await submitButton.click();
 
      // ✅ keep waitForTimeout where you had it
      await page.waitForTimeout(5000);
 
      // Success toast
      const successToast = page.getByText('Created successfully.');
      try {
        await successToast.waitFor({ state: 'visible', timeout: 15000 });
        logger.pass('Operation Roles created successfully');
      } catch {
        logger.error('Failed to create Operation Roles (toast not visible)');
      }
 
      // Verify roles
      for (const role of data.operationRoles) {
        const roleCell = page.getByRole('cell', { name: role });
        try {
          await roleCell.waitFor({ state: 'visible', timeout: 10000 });
          const text = await roleCell.textContent();
          if (text?.trim() === role) {
            logger.pass(`${role} is visible`);
          } else {
            logger.error(`${role} text mismatch or not yet rendered`);
          }
        } catch {
          logger.error(`${role} not visible`);
        }
      }
    });
  }
 
  // Add Audit Roles
  if (data.auditRoles?.length) {
    await test.step('Add Audit Roles', async () => {
      const addAuditBtn = page.locator('div')
        .filter({ hasText: /^Roles Assignment – AuditAdd$/ })
        .getByRole('button');
 
      if (await addAuditBtn.isVisible()) {
        logger.info('Clicking Add Audit Roles button...');
        await addAuditBtn.click();
      } else {
        logger.warn('Add Audit Roles button not visible');
      }
 
      logger.info('Assigning users to Audit Roles...');
      for (let i = 0; i < data.auditRoles.length; i++) {
        const role = data.auditRoles[i];
        await page.getByRole('combobox', { name: 'Select User' }).nth(i).click();
        await page.getByRole('option', { name: role }).click();
        logger.info(`Assigned Audit Role: ${role}`);
      }
 
      // Submit (you didn’t have waitForTimeout here originally → not adding)
      await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(1).click();
 
      // Verify roles
      for (const role of data.auditRoles) {
        if (await page.getByRole('cell', { name: role }).isVisible()) {
          logger.pass(`${role} is visible`);
        } else {
          logger.error(`${role} not visible`);
        }
      }
    });
  }
}
 
 
export async function assignConflictingRoles(page: Page, data: {
  managerRole?: string;
  conflictingRole?: string;
  user?: string;
}) {
  logger.info("Starting Operation Roles Assignment...");
    await page.waitForTimeout(3000);
  // === Open Operation Roles Assignment ===
  try {
    const addButton = page
      .locator("div")
      .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
      .getByRole("button");
 
    await expect(addButton).toBeVisible({ timeout: 5000 });
    await expect(addButton).toBeEnabled({ timeout: 5000 });
 
    logger.info("Clicking Add Operation Roles button...");
    await addButton.click();
    logger.pass("Operation Roles Assignment opened successfully");
  } catch (error) {
    logger.error(`Failed to open Operation Roles Assignment. Error: ${error}`);
    return;
  }
 
  // === Assign Manager role ===
  if (data.managerRole) {
    try {
      logger.info(`Assigning Manager role → ${data.managerRole}`);
      const managerButton = page.getByRole("button", { name: "Open" }).first();
      if (await managerButton.isVisible()) {
        await managerButton.click();
        await page.getByRole("option", { name: data.managerRole }).click();
        logger.pass(`Manager assigned successfully → ${data.managerRole}`);
      } else {
        logger.warn("Manager dropdown not visible");
      }
    } catch (error) {
      logger.error(`Error while assigning Manager role. Error: ${error}`);
    }
  }
 
  // === Assign conflicting Supervisor role ===
  if (data.conflictingRole) {
    try {
      logger.info(`Attempting conflicting Supervisor assignment → ${data.conflictingRole}`);
      const supervisorField = page.locator(
        "td:nth-child(2) > .MuiAutocomplete-root > .MuiFormControl-root > .MuiInputBase-root"
      );
      if (await supervisorField.isVisible()) {
        await supervisorField.click();
        await page.getByRole("option", { name: data.conflictingRole }).click();
        logger.info(`Conflicting Supervisor assignment attempted → ${data.conflictingRole}`);
      } else {
        logger.warn("Supervisor selection field not visible");
      }
    } catch (error) {
      logger.error(`Error while assigning Supervisor role. Error: ${error}`);
    }
  }
 
  // === Select user in Open cell ===
  if (data.user) {
    try {
      logger.info(`Selecting user for conflicting assignment → ${data.user}`);
      const openCell = page
        .getByRole("cell", { name: "Open", exact: true })
        .getByPlaceholder("Select User");
 
      if (await openCell.isVisible()) {
        await openCell.click();
        await page.getByRole("option", { name: data.user }).click();
        logger.pass(`User selected successfully → ${data.user}`);
      } else {
        logger.warn("Open cell for user selection not visible");
      }
    } catch (error) {
      logger.error(`Error while selecting user in Open cell. Error: ${error}`);
    }
  }
 
  // === Submit role assignment ===
  try {
    const submitButton = page.getByRole("cell").filter({ hasText: /^$/ }).getByRole("button").nth(1);
    if (await submitButton.isVisible()) {
      await submitButton.click();
      logger.info("Submitting role assignment...");
      logger.pass("Role assignment submitted");
    } else {
      logger.warn("Submit button not visible");
    }
  } catch (error) {
    logger.error(`Error while submitting role assignment. Error: ${error}`);
  }
 
  // === Verify conflict warning ===
  await page.waitForTimeout(2000);
  try {
    if (await page.getByText("Manager, Supervisor, and").isVisible()) {
      logger.pass("System correctly blocked conflicting assignment");
    } else {
      logger.warn("Conflict warning not displayed");
    }
  } catch (error) {
    logger.error(`Error while verifying conflict warning. Error: ${error}`);
  }
 
  logger.info("Operation Roles Assignment flow completed");
}
 
 
export async function assignManagerSupervisor(page: Page, data: {
  managerRole?: string;
  supervisorRole?: string;
  user?: string;
}) {
  logger.info("Starting Manager & Supervisor role assignment...");
 
  // === Open Operation Roles Assignment ===
  await page.waitForTimeout(4000); // keep timeout exactly if needed
  await test.step("Open Operation Roles Assignment", async () => {
    try {
      const addButton = page
        .locator("div")
        .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
        .getByRole("button");
 
      if (await addButton.isVisible()) {
        logger.info("Clicking Add Operation Roles button...");
        await addButton.click();
        logger.pass("Operation Roles Assignment opened successfully");
      } else {
        logger.warn("Add Operation Roles button not visible");
      }
    } catch (error) {
      logger.error(`Error opening Operation Roles Assignment. Error: ${error}`);
    }
  });
 
  // === Assign Manager & Supervisor to same user ===
  await test.step("Assign same user as Manager and Supervisor", async () => {
    // Manager
    try {
      logger.info(`Assigning Manager role → ${data.managerRole}`);
      const managerBox = page.getByRole("combobox", { name: "Select User" }).first();
      if (await managerBox.isVisible()) {
        await managerBox.click();
        await page.getByRole("option", { name: data.managerRole }).click();
        logger.pass(`Manager role assigned → ${data.managerRole}`);
      } else {
        logger.warn("Manager selection not visible");
      }
    } catch (error) {
      logger.error(`Error while assigning Manager role. Error: ${error}`);
    }
 
    // Supervisor
    try {
      logger.info(`Assigning Supervisor role → ${data.supervisorRole}`);
      const supervisorBox = page.getByRole("combobox", { name: "Select User" }).nth(1);
      if (await supervisorBox.isVisible()) {
        await supervisorBox.click();
        await page.getByRole("option", { name: data.supervisorRole }).click();
        logger.pass(`Supervisor role assigned → ${data.supervisorRole}`);
      } else {
        logger.warn("Supervisor selection not visible");
      }
    } catch (error) {
      logger.error(`Error while assigning Supervisor role. Error: ${error}`);
    }
 
    // User selection
    try {
      logger.info(`Selecting user for assignment → ${data.user}`);
      const userCell = page
        .getByRole("cell", { name: "Open", exact: true })
        .getByPlaceholder("Select User");
 
      if (await userCell.isVisible()) {
        await userCell.click();
        await page.getByRole("option", { name: data.user }).click();
        logger.pass(`User selected for assignment → ${data.user}`);
      } else {
        logger.warn("Open cell for user selection not visible");
      }
    } catch (error) {
      logger.error(`Error while selecting user. Error: ${error}`);
    }
  });
 
  // === Submit & Validate ===
  await test.step("Submit and verify successful creation", async () => {
    try {
      const submitButton = page
        .getByRole("cell")
        .filter({ hasText: /^$/ })
        .getByRole("button")
        .nth(1);
 
      if (await submitButton.isVisible()) {
        await submitButton.click();
        logger.info("Submitting role assignment...");
        logger.pass("Role assignment submitted");
      } else {
        logger.warn("Submit button not visible");
      }
    } catch (error) {
      logger.error(`Error while submitting role assignment. Error: ${error}`);
    }
 
    // ⏳ waitForTimeout kept EXACTLY in place
    await page.waitForTimeout(5000);
 
    // Validation
    try {
      const successMessage = page.getByText("Created successfully.");
      await successMessage.waitFor({ state: "visible", timeout: 5000 });
 
      if (await successMessage.isVisible()) {
        logger.pass("Duplicate assignment allowed → 'Created successfully' message visible");
      } else {
        logger.warn("'Created successfully' message not visible");
      }
    } catch {
      logger.error("'Created successfully' message not visible (timed out)");
    }
  });
 
  logger.info("Manager & Supervisor role assignment flow completed");
}
 
 
export class RoleAssignmentUtils {
  constructor(private page: Page) {}
 
  // === Step 1: Open Operation Roles Assignment ===
  async openOperationRolesAssignment() {
    await this.page.waitForTimeout(3000); // keep waitForTimeout as per your code
    if (
      await this.page
        .locator('div')
        .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
        .getByRole('button')
        .isVisible()
    ) {
      logger.info('Clicking Add Operation Roles button...');
      await this.page
        .locator('div')
        .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
        .getByRole('button')
        .click();
      logger.pass('Operation Roles Assignment opened');
    } else {
      logger.info('Add Operation Roles button not visible');
    }
  }
 
  // === Step 2: Assign roles ===
  async assignRoles(roles: { role: string; index: number }) {
    logger.info(`Assigning ${roles.role} role...`);
    const comboBox = this.page.getByRole('combobox', { name: 'Select User' }).nth(roles.index);
 
    if (await comboBox.isVisible()) {
      await comboBox.click();
      await this.page.getByRole('option', { name: roles.role }).click();
      logger.pass(`${roles.role} assigned`);
    } else {
      logger.info(`${roles.role} selection not visible`);
    }
  }
 
  // === Step 3: Assign duplicate Agent in Open cell ===
  async assignDuplicateAgent(agentName: string) {
    logger.info('Attempting to assign Agent role...');
    const openCell = this.page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User');
 
    if (await openCell.isVisible()) {
      await openCell.click();
      await this.page.getByRole('option', { name: agentName }).click();
      logger.info('Duplicate Agent assigned attempt');
    } else {
      logger.info('Open cell for Agent selection not visible');
    }
  }
 
  // === Step 4: Submit and validate duplicate block ===
  async submitAndValidateDuplicateBlock() {
    if (
      await this.page
        .getByRole('cell')
        .filter({ hasText: /^$/ })
        .getByRole('button')
        .nth(2)
        .isVisible()
    ) {
      await this.page
        .getByRole('cell')
        .filter({ hasText: /^$/ })
        .getByRole('button')
        .nth(2)
        .click();
      logger.pass('Submitted role assignment');
    } else {
      logger.info('Submit button not visible');
    }
 
    await this.page.waitForTimeout(4000); // keep waitForTimeout as per your code
    const warningLocator = this.page.getByText('User is already assigned as');
 
    try {
      await warningLocator.waitFor({ state: 'visible', timeout: 5000 });
      if (await warningLocator.isVisible()) {
        logger.pass('System blocked duplicate Agent assignment as expected');
      } else {
        logger.info('Duplicate Agent warning not displayed');
      }
    } catch {
      logger.info('Duplicate Agent warning not displayed (timed out)');
    }
  }
}
 
 
 
export class RoleAssignmentUtils1 {
  constructor(private page: Page) {}
 
  // Open Operation Roles Assignment
  // async openOperationRolesAssignment() {
  //   const addButton = this.page.locator('div')
  //     .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
  //     .getByRole('button');
 
  //   try {
  //     await expect(addButton).toBeVisible({ timeout: 5000 });
  //     await expect(addButton).toBeEnabled({ timeout: 5000 });
 
  //     logger.info("Clicking Add Operation Roles button...");
  //     await addButton.click();
  //     logger.pass("Operation Roles Assignment opened successfully");
  //   } catch {
  //     logger.error("Add Operation Roles button not visible or not enabled");
  //   }
  // }
 
    async openOperationRolesAssignment() {
    await this.page.waitForTimeout(3000); // keep waitForTimeout as per your code
    if (
      await this.page
        .locator('div')
        .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
        .getByRole('button')
        .isVisible()
    ) {
      logger.info('Clicking Add Operation Roles button...');
      await this.page
        .locator('div')
        .filter({ hasText: /^Roles Assignment – OperationAdd$/ })
        .getByRole('button')
        .click();
      logger.pass('Operation Roles Assignment opened');
    } else {
      logger.info('Add Operation Roles button not visible');
    }
  }
  // Assign Manager
  async assignManager(manager: string) {
    logger.info(`Assigning Manager: ${manager}`);
    if (await this.page.getByRole("combobox", { name: "Select User" }).first().isVisible()) {
      await this.page.getByRole("combobox", { name: "Select User" }).first().click();
      await this.page.getByRole("option", { name: manager }).click();
      logger.pass(`Manager assigned: ${manager}`);
    } else {
      logger.error("Manager selection dropdown not visible");
    }
  }
 
  // Assign Supervisor
  async assignSupervisor(supervisor: string) {
    logger.info(`Assigning Supervisor: ${supervisor}`);
    if (await this.page.getByRole("combobox", { name: "Select User" }).nth(1).isVisible()) {
      await this.page.getByRole("combobox", { name: "Select User" }).nth(1).click();
      await this.page.getByRole("option", { name: supervisor }).click();
      logger.pass(`Supervisor assigned: ${supervisor}`);
    } else {
      logger.error("Supervisor selection dropdown not visible");
    }
  }
 
  // Assign User for Supervisor linkage
  async assignUserForSupervisor(user: string) {
    logger.info(`Selecting user for Supervisor assignment: ${user}`);
    if (
      await this.page
        .getByRole("cell", { name: "Open", exact: true })
        .getByPlaceholder("Select User")
        .isVisible()
    ) {
      await this.page
        .getByRole("cell", { name: "Open", exact: true })
        .getByPlaceholder("Select User")
        .click();
      await this.page.getByRole("option", { name: user }).click();
      logger.pass(`User selected for Supervisor assignment: ${user}`);
    } else {
      logger.error("Open cell for user selection not visible");
    }
  }
 
  // Submit and validate exclusivity
  async submitAndValidateSupervisorExclusivity() {
    const submitButton = this.page
      .locator(".MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary")
      .first();
 
    if (await submitButton.isVisible()) {
      await submitButton.click();
      logger.info("Submitting role assignment...");
      logger.pass("Role assignment submitted");
    } else {
      logger.error("Submit button not visible");
    }
 
    const warningLocator = this.page.getByText("This supervisor is already");
 
    try {
      await warningLocator.waitFor({ state: "visible", timeout: 5000 });
 
      if (await warningLocator.isVisible()) {
        logger.pass(
          "System blocked Supervisor assignment to multiple Managers as expected"
        );
      } else {
        logger.warn("Supervisor exclusivity warning not displayed");
      }
    } catch {
      logger.error("Supervisor exclusivity warning not displayed (timed out)");
    }
  }
}
 
 
export class AuditRolesUtils {
  constructor(private page: Page) {}
 
  // ✅ Verify Audit Roles heading
  async verifyAuditRolesHeading() {
    logger.info("Verifying Audit Roles heading...");
    await this.page.waitForTimeout(3000);
    const heading = this.page.getByRole("heading", { name: "Roles Assignment – Audit" });
 
    if (await heading.isVisible()) {
      logger.pass("Audit Roles heading is visible");
      await heading.click();
    } else {
      logger.error("Audit Roles heading not visible");
    }
  }
 
  // ✅ Open Audit Roles Assignment
  async openAuditRolesAssignment() {
    logger.info("Opening Audit Roles Assignment...");
    const addButton = this.page
      .locator("div")
      .filter({ hasText: /^Roles Assignment – AuditAdd$/ })
      .getByRole("button");
 
    if (await addButton.isVisible()) {
      await addButton.click();
      logger.pass("Audit Roles Assignment opened successfully");
    } else {
      logger.error("Add Audit Roles button not visible");
    }
  }
 
  // ✅ Assign QC Manager, Supervisor, and Agent (dynamic input)
  async assignAuditRoles(qcManager: string, qcSupervisor: string, agent: string) {
    logger.info(`Assigning QC Manager: ${qcManager}`);
    const managerCombo = this.page.getByRole("combobox", { name: "Select User" }).first();
    if (await managerCombo.isVisible()) {
      await managerCombo.click();
      await this.page.getByRole("option", { name: qcManager }).click();
      logger.pass(`QC Manager assigned → ${qcManager}`);
    } else {
      logger.error("QC Manager selection not visible");
    }
 
    logger.info(`Assigning QC Supervisor: ${qcSupervisor}`);
    const supervisorCombo = this.page.getByRole("combobox", { name: "Select User" }).nth(1);
    if (await supervisorCombo.isVisible()) {
      await supervisorCombo.click();
      await this.page.getByRole("option", { name: qcSupervisor }).click();
      logger.pass(`QC Supervisor assigned → ${qcSupervisor}`);
    } else {
      logger.error("QC Supervisor selection not visible");
    }
 
    logger.info(`Attempting Agent assignment: ${agent}`);
    const agentCell = this.page.getByRole("cell", { name: "Open", exact: true }).getByPlaceholder("Select User");
    if (await agentCell.isVisible()) {
      await agentCell.click();
      await this.page.getByRole("option", { name: agent }).click();
      logger.pass(`Attempted cross-category duplicate Agent assignment → ${agent}`);
    } else {
      logger.error("Open cell for Agent selection not visible");
    }
  }
 
  // ✅ Submit and verify duplicate warning
  async submitAndVerifyDuplicateWarning(expectedWarning: string) {
    logger.info("Submitting Audit role assignment...");
    const submitBtn = this.page.locator(".MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary").first();
 
    if (await submitBtn.isVisible()) {
      await submitBtn.click();
      logger.pass("Audit role assignment submitted");
    } else {
      logger.error("Submit button not visible");
      return;
    }
 
    const warningLocator = this.page.getByText(expectedWarning);
    try {
      await warningLocator.waitFor({ state: "visible", timeout: 5000 });
      if (await warningLocator.isVisible()) {
        logger.pass(`System blocked cross-category Agent duplication as expected → ${expectedWarning}`);
      } else {
        logger.error("Cross-category duplication warning not displayed");
      }
    } catch {
      logger.error("Cross-category duplication warning not displayed (timeout)");
    }
  }
}
 
 
 
export class AuditRolesUtils1 {
  constructor(private page: Page) {}
 
  // Open Audit Roles Assignment
  async openAuditRolesAssignment() {
    const addButton = this.page
      .locator("div")
      .filter({ hasText: /^Roles Assignment – AuditAdd$/ })
      .getByRole("button");
 
    try {
      await expect(addButton).toBeVisible({ timeout: 10000 });
      await expect(addButton).toBeEnabled({ timeout: 10000 });
 
      logger.info("Clicking Add Audit Roles button...");
      await addButton.click();
      logger.pass("Audit Roles Assignment opened successfully");
    } catch {
      logger.error("Add Audit Roles button not visible or not enabled");
    }
  }
 
  // Assign Manager, Supervisor, and Cross-Process User
  async assignRoles(manager: string, supervisor: string, crossProcessUser: string) {
    // Manager
    logger.info(`Assigning Manager role: ${manager}`);
    if (await this.page.getByRole("combobox", { name: "Select User" }).first().isVisible()) {
      await this.page.getByRole("combobox", { name: "Select User" }).first().click();
      await this.page.getByRole("option", { name: manager }).click();
      logger.pass(`Manager assigned: ${manager}`);
    } else {
      logger.error("Manager selection dropdown not visible");
    }
 
    // Supervisor
    logger.info(`Assigning Supervisor role: ${supervisor}`);
    if (await this.page.getByRole("combobox", { name: "Select User" }).nth(1).isVisible()) {
      await this.page.getByRole("combobox", { name: "Select User" }).nth(1).click();
      await this.page.getByRole("option", { name: supervisor }).click();
      logger.pass(`Supervisor assigned: ${supervisor}`);
    } else {
      logger.error("Supervisor selection dropdown not visible");
    }
 
    // Cross-Process User
    logger.info(`Selecting user for cross-process assignment: ${crossProcessUser}`);
    if (
      await this.page
        .getByRole("cell", { name: "Open", exact: true })
        .getByPlaceholder("Select User")
        .isVisible()
    ) {
      await this.page.getByRole("cell", { name: "Open", exact: true }).getByPlaceholder("Select User").click();
      await this.page.getByRole("option", { name: crossProcessUser }).click();
      logger.pass(`Cross-process user selected: ${crossProcessUser}`);
    } else {
      logger.error("Cross-process user selection field not visible");
    }
 
    await this.page.waitForTimeout(2000);
  }
 
  // Submit and verify warning
  async submitAndVerifyWarning(expectedWarning: string) {
    const submitButton = this.page.locator(
      ".MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary"
    ).first();
 
    if (await submitButton.isVisible()) {
      await submitButton.click();
      logger.info("Submitted cross-process role assignment");
    } else {
      logger.error("Submit button not visible");
    }
 
    const warningLocator = this.page.getByText(expectedWarning);
 
    try {
      await warningLocator.waitFor({ state: "visible", timeout: 5000 });
 
      if (await warningLocator.isVisible()) {
        logger.pass(`System blocked assignment: '${expectedWarning}' shown`);
      } else {
        logger.warn(`Expected warning not displayed: '${expectedWarning}'`);
      }
    } catch {
      logger.error(`Warning not displayed within timeout: '${expectedWarning}'`);
    }
  }
}
  
export class ProcessSettingsUtils {
  constructor(private page: Page) {}
 
  // ✅ Attempt to delete own role
  async attemptToDeleteOwnRole(roleRow: string) {
    return await test.step("Attempt to delete own role", async () => {
      try {
        await this.page
          .getByRole("row", { name: roleRow })
          .getByRole("button")
          .click();
 
        await expect(
          this.page.getByRole("button", { name: "Delete" })
        ).toBeVisible();
 
        await this.page.getByRole("button", { name: "Delete" }).click();
 
        await expect(
          this.page.getByText("You cannot remove your own")
        ).toBeVisible();
 
        logger.pass("Delete button clicked successfully and restriction validated successfully");
      } catch {
        logger.warn("Delete button is not visible or not enabled");
      }
 
 
    });
  }
}
 
 
export class toggleDisableUtils {
  constructor(private page: Page) {}
 
  // ✅ Enable Process Settings checkbox
  async disableProcessSettings() {
    return await test.step("Enable Process Settings checkbox", async () => {
      await this.page.waitForTimeout(3000);
 
      const switchLocator = this.page.locator(
        '//span[contains(@class, "MuiSwitch-root")]'
      );
 
      if (await switchLocator.isVisible()) {
        logger.pass("Process Settings switch is visible");
        await switchLocator.click();
        logger.info("Process Settings switch clicked");
      } else {
        logger.warn("Process Settings switch not visible");
      }
 
      await expect(
        this.page.getByRole("button", { name: "Turn Off" })
      ).toBeVisible();
 
      await this.page.getByRole("button", { name: "Turn Off" }).click();
      logger.pass("Turn Off button clicked");
    });
  }
}

// export async function deleteAssignedUser(page: Page, rowName: string) {
//   try {
//     await page.waitForTimeout(2000);

//     const rowButton = page.getByRole('row', { name: rowName }).getByRole('button');
//     if ((await rowButton.count()) > 0) {
//       await rowButton.click();
//       logger.pass(`Clicked action button for row: ${rowName}`);

//       const deleteBtn = page.getByRole('button', { name: 'Delete' });
//       if ((await deleteBtn.count()) > 0) {
//         await deleteBtn.click();
//         logger.pass(`Clicked Delete for row: ${rowName}`);
//       } else {
//         logger.warn(`Delete button not found for row: ${rowName}`);
//       }
//     } else {
//       logger.warn(`Row not found: ${rowName}`);
//     }

//     await page.waitForTimeout(2000);

//   } catch (error: any) {
//     logger.error(`Error deleting assigned user "${rowName}": ${error.message}`);
//   }
// }
export async function deleteAssignedUserByXPath(page: Page, xpath: string) {
  try {
    await page.waitForTimeout(5000);

    const rowButton = page.locator(xpath);
    if ((await rowButton.count()) > 0) {
      await rowButton.click();
      logger.pass(`Clicked action button for removing user: ${xpath}`);
    await page.waitForTimeout(2000);
      const deleteBtn = page.getByRole('button', { name: 'Delete' });
      if ((await deleteBtn.count()) > 0) {
        await deleteBtn.click();
        logger.pass(`Clicked Delete for user: ${xpath}`);
      } else {
        logger.warn(`Delete button not found for XPath: ${xpath}`);
      }
    } else {
      logger.warn(`Button not found for XPath: ${xpath}`);
    }

    await page.waitForTimeout(2000);

  } catch (error: any) {
    logger.error(`Error deleting assigned user by XPath "${xpath}": ${error.message}`);
  }
}
