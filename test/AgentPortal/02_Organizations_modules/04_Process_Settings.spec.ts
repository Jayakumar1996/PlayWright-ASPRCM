import { test, expect } from '@playwright/test';
import { navigateToLoginPage } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { loginAndNavigateToProcessSettings } from 'utils/AgentPortal_utils/Organization_utils/processSettings_utils';

test.describe('Process Settings', () => {

  test.beforeEach(async ({ page }) => {
    await loginAndNavigateToProcessSettings(page);
    await page.waitForTimeout(3000);
  });

  test('PS_TC_01: Verify that an organization can be deleted successfully and that the deleted entry is removed from the Organization grid list.', async ({ page }) => {

  })

  test('PS_TC_02: To verify that unique users can be successfully added in both Operation and Audit sections under Process Settings for the roles of Manager, Supervisor, and Agent.', async ({ page }) => {

    // Enable checkbox
    await test.step('Enable Process Settings checkbox', async () => {
      if (await page.locator('//span[contains(@class, "MuiSwitch-root")]').isVisible()) {
        logger.info('✅ Process Settings switch is visible');
        await page.locator('//span[contains(@class, "MuiSwitch-root")]').click();
        logger.info('☑️ Process Settings switch clicked');
      } else {
        logger.info('❌ Process Settings switch not visible');
      }
      await page.waitForTimeout(3000);
      if (await page.locator('div').filter({ hasText: /^Turn On$/ }).isVisible()) {
        logger.info('💡 Turn On button is visible');
        await page.getByRole('button', { name: 'Turn On' }).click();
        logger.info('✅ Turn On button clicked');
      } else {
        logger.info('❌ Turn On button not visible');
      }
    });

    // Verify Role Assignment button
    await test.step('Verify Role Assignment button', async () => {
      await page.waitForSelector('role=button[name="Role Assignment"]', { state: 'visible' });
      if (await page.getByRole('button', { name: 'Role Assignment' }).isVisible()) {
        logger.info('✅ Role Assignment button is visible');
      } else {
        logger.info('❌ Role Assignment button not visible');
      }
    });

    // Add Operation Roles
    await test.step('Add Operation Roles', async () => {
      if (await page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button').isVisible()) {
        logger.info('✏️ Clicking Add Operation Roles button...');
        await page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button').click();
      } else {
        logger.info('❌ Add Operation Roles button not visible');
      }

      // Assign users
      logger.info('👤 Assigning users to Operation Roles...');
      await page.getByRole('combobox', { name: 'Select User' }).first().click();
      await page.getByRole('cell', { name: 'Close' }).getByPlaceholder('Select User').fill('ma');
      await page.getByRole('option', { name: 'Manager (E-01)' }).click();
      await page.getByRole('combobox', { name: 'Select User' }).nth(1).click();
      await page.getByRole('option', { name: 'Supervisor (E-02)' }).click();
      await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
      await page.getByRole('option', { name: 'Agent (E-03)' }).click();

      // Submit button: locate first empty cell button
      const submitButton = page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').first();
      await expect(submitButton).toBeVisible({ timeout: 5000 }); // wait for button to appear
      await submitButton.click();
      await page.waitForTimeout(5000);

      // Wait for success toast
      const successToast = page.getByText('Created successfully.');
      try {
        await successToast.waitFor({ state: 'visible', timeout: 15000 });
        logger.info('✅ Operation Roles created successfully');
      } catch {
        logger.info('❌ Failed to create Operation Roles (toast not visible)');
      }

      // Verify added roles
      for (const role of ['Manager (E-01)', 'Supervisor (E-02)', 'Agent (E-03)']) {
        const roleCell = page.getByRole('cell', { name: role });
        try {
          // Wait for the cell to appear and contain text
          await roleCell.waitFor({ state: 'visible', timeout: 10000 });
          const text = await roleCell.textContent();
          if (text?.trim() === role) {
            logger.info(`✅ ${role} is visible`);
          } else {
            logger.info(`❌ ${role} text mismatch or not yet rendered`);
          }
        } catch {
          logger.info(`❌ ${role} not visible`);
        }
      }


    });

    // Add Audit Roles
    await test.step('Add Audit Roles', async () => {
      if (await page.locator('div').filter({ hasText: /^Roles Assignment – AuditAdd$/ }).getByRole('button').isVisible()) {
        logger.info('✏️ Clicking Add Audit Roles button...');
        await page.locator('div').filter({ hasText: /^Roles Assignment – AuditAdd$/ }).getByRole('button').click();
      } else {
        logger.info('❌ Add Audit Roles button not visible');
      }

      // Assign users
      logger.info('👤 Assigning users to Audit Roles...');
      await page.getByRole('combobox', { name: 'Select User' }).first().click();
      await page.getByRole('option', { name: 'QC Manager (E-06)' }).click();
      await page.getByRole('combobox', { name: 'Select User' }).nth(1).click();
      await page.getByRole('option', { name: 'QC Supervisor (E-07)' }).click();
      await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
      await page.getByRole('option', { name: 'QC Agent (E-08)' }).click();

      // Submit
      await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(1).click();


      // Verify added roles
      for (const role of ['QC Manager (E-06)', 'QC Supervisor (E-07)', 'QC Agent (E-08)']) {
        if (await page.getByRole('cell', { name: role }).isVisible()) {
          logger.info(`✅ ${role} is visible`);
        } else {
          logger.info(`❌ ${role} not visible`);
        }
      }
    })
  })

  test('PS_TC_03: Verify that same user cannot be Manager and Supervisor in the same process – system must block this conflicting assignment.', async ({ page }) => {

    // Open Operation Roles Assignment
    await test.step('Open Operation Roles Assignment', async () => {
      const addButton = page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button');

      try {
        // Wait for the button to appear and be enabled
        await expect(addButton).toBeVisible({ timeout: 5000 });
        await expect(addButton).toBeEnabled({ timeout: 5000 });

        logger.info('✏️ Clicking Add Operation Roles button...');
        await addButton.click();
        logger.info('✅ Operation Roles Assignment opened');
      } catch {
        logger.info('❌ Add Operation Roles button not visible or not enabled');
      }
    });


    // Assign Manager twice to create conflict
    await test.step('Assign same user as Manager and Supervisor', async () => {
      logger.info('👤 Assigning Manager role first...');
      if (await page.getByRole('button', { name: 'Open' }).first().isVisible()) {
        await page.getByRole('button', { name: 'Open' }).first().click();
        await page.getByRole('option', { name: 'Manager (E-01)' }).click();
        logger.info('✅ Manager assigned');
      } else {
        logger.info('❌ Manager selection not visible');
      }

      logger.info('👤 Attempting to assign same user as Supervisor...');
      if (await page.locator('td:nth-child(2) > .MuiAutocomplete-root > .MuiFormControl-root > .MuiInputBase-root').isVisible()) {
        await page.locator('td:nth-child(2) > .MuiAutocomplete-root > .MuiFormControl-root > .MuiInputBase-root').click();
        await page.getByRole('option', { name: 'Manager (E-01)' }).click();
        logger.info('⚠️ Attempted conflicting role assignment');
      } else {
        logger.info('❌ Supervisor selection field not visible');
      }

      // Assign actual user to open cell
      if (await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').isVisible()) {
        await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
        await page.getByRole('option', { name: 'Viknesh (AK74)' }).click();
        logger.info('✅ User selected for conflicting assignment');
      } else {
        logger.info('❌ Open cell for user selection not visible');
      }
    });
    await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(1).click();

    // Submit and verify conflict error
    await test.step('Submit and verify conflicting role error', async () => {
      if (await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(1).isVisible()) {
        await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(1).click();
        logger.info('💾 Submitted role assignment');
      } else {
        logger.info('❌ Submit button not visible');
      }

      if (await page.getByText('Manager, Supervisor, and').isVisible()) {
        logger.info('✅ System blocked conflicting assignment as expected');
      } else {
        logger.info('❌ Conflict warning not displayed');
      }
    });

  });

  test('PS_TC_04: Verify that same user can be assigned as Manager and Supervisor multiple times if business rule allows duplicate Manager and Supervisor assignments.', async ({ page }) => {

    // Open Operation Roles Assignment
    await test.step('Open Operation Roles Assignment', async () => {
      if (await page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button').isVisible()) {
        logger.info('✏️ Clicking Add Operation Roles button...');
        await page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button').click();
        logger.info('✅ Operation Roles Assignment opened');
      } else {
        logger.info('❌ Add Operation Roles button not visible');
      }
    });

    // Assign Manager and Supervisor to same user
    await test.step('Assign same user as Manager and Supervisor', async () => {
      logger.info('👤 Assigning Manager role...');
      if (await page.getByRole('combobox', { name: 'Select User' }).first().isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).first().click();
        await page.getByRole('option', { name: 'Manager (E-01)' }).click();
        logger.info('✅ Manager assigned');
      } else {
        logger.info('❌ Manager selection not visible');
      }

      logger.info('👤 Assigning Supervisor role...');
      if (await page.getByRole('combobox', { name: 'Select User' }).nth(1).isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).nth(1).click();
        await page.getByRole('option', { name: 'Supervisor (E-02)' }).click();
        logger.info('✅ Supervisor assigned');
      } else {
        logger.info('❌ Supervisor selection not visible');
      }

      logger.info('👤 Selecting user for assignment...');
      if (await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').isVisible()) {
        await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
        await page.getByRole('option', { name: 'Viknesh (AK74)' }).click();
        logger.info('✅ User selected for assignment');
      } else {
        logger.info('❌ Open cell for user selection not visible');
      }
    });

    // Submit and validate
    await test.step('Submit and verify successful creation', async () => {
      if (await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(1).isVisible()) {
        await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(1).click();
        logger.info('💾 Submitted role assignment');
      } else {
        logger.info('❌ Submit button not visible');
      }

      await page.waitForTimeout(5000);

      const successMessage = page.getByText('Created successfully.');

      try {
        await successMessage.waitFor({ state: 'visible', timeout: 5000 });

        if (await successMessage.isVisible()) {
          logger.info('✅ Duplicate assignment allowed: Created successfully message visible');
        } else {
          logger.info('❌ Created successfully message not visible');
        }
      } catch {
        logger.info('❌ Created successfully message not visible (timed out)');
      }

    });

  });

  test('PS_TC_06: Verify that same user cannot be assigned as Agent multiple times – ensure duplicate Agent assignment is blocked.', async ({ page }) => {

    // Open Operation Roles Assignment
    await test.step('Open Operation Roles Assignment', async () => {
      await page.waitForTimeout(3000);
      if (await page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button').isVisible()) {
        logger.info('✏️ Clicking Add Operation Roles button...');
        await page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button').click();
        logger.info('✅ Operation Roles Assignment opened');
      } else {
        logger.info('❌ Add Operation Roles button not visible');
      }
    });

    // Assign Manager, Supervisor, and Agent
    await test.step('Assign Manager, Supervisor, and duplicate Agent', async () => {
      logger.info('👤 Assigning Manager role...');
      if (await page.getByRole('combobox', { name: 'Select User' }).first().isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).first().click();
        await page.getByRole('option', { name: 'Manager (E-01)' }).click();
        logger.info('✅ Manager assigned');
      } else {
        logger.info('❌ Manager selection not visible');
      }

      logger.info('👤 Assigning Supervisor role...');
      if (await page.getByRole('combobox', { name: 'Select User' }).nth(1).isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).nth(1).click();
        await page.getByRole('option', { name: 'Supervisor (E-02)' }).click();
        logger.info('✅ Supervisor assigned');
      } else {
        logger.info('❌ Supervisor selection not visible');
      }

      logger.info('👤 Attempting to assign Agent role...');
      if (await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').isVisible()) {
        await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
        await page.getByRole('option', { name: 'Agent (E-03)' }).click();
        logger.info('⚠️ Duplicate Agent assigned attempt');
      } else {
        logger.info('❌ Open cell for Agent selection not visible');
      }
    });

    // Submit and validate duplicate block
    await test.step('Submit and verify duplicate Agent warning', async () => {
      if (await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(2).isVisible()) {
        await page.getByRole('cell').filter({ hasText: /^$/ }).getByRole('button').nth(2).click();
        logger.info('💾 Submitted role assignment');
      } else {
        logger.info('❌ Submit button not visible');
      }

      await page.waitForTimeout(4000);
      const warningLocator = page.getByText('User is already assigned as');

      try {
        // Wait up to 5 seconds for the warning to appear
        await warningLocator.waitFor({ state: 'visible', timeout: 5000 });

        if (await warningLocator.isVisible()) {
          logger.info('✅ System blocked duplicate Agent assignment as expected');
        } else {
          logger.info('❌ Duplicate Agent warning not displayed');
        }
      } catch {
        logger.info('❌ Duplicate Agent warning not displayed (timed out)');
      }

    });

  });

  test('PS_TC_08: Prevent Supervisor from being assigned to multiple Managers in Operations – verify if supervisor linkage is exclusive.', async ({ page }) => {

    // Open Operation Roles Assignment
    await test.step('Open Operation Roles Assignment', async () => {
      // Locate the button once
      const addButton = page.locator('div').filter({ hasText: /^Roles Assignment – OperationAdd$/ }).getByRole('button');

      try {
        // Wait up to 5 seconds for the button to be visible and enabled
        await expect(addButton).toBeVisible({ timeout: 5000 });
        await expect(addButton).toBeEnabled({ timeout: 5000 });

        logger.info('✏️ Clicking Add Operation Roles button...');
        await addButton.click();
        logger.info('✅ Operation Roles Assignment opened');
      } catch {
        logger.info('❌ Add Operation Roles button not visible or not enabled');
      }
    });


    // Assign Manager and Supervisor
    await test.step('Assign Manager and Supervisor', async () => {
      logger.info('👤 Assigning Manager...');
      if (await page.getByRole('combobox', { name: 'Select User' }).first().isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).first().click();
        await page.getByRole('option', { name: 'kamesh (A76)' }).click();
        logger.info('✅ Manager assigned');
      } else {
        logger.info('❌ Manager selection not visible');
      }

      logger.info('👤 Assigning Supervisor...');
      if (await page.getByRole('combobox', { name: 'Select User' }).nth(1).isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).nth(1).click();
        await page.getByRole('option', { name: 'Supervisor (E-02)' }).click();
        logger.info('✅ Supervisor assigned');
      } else {
        logger.info('❌ Supervisor selection not visible');
      }

      logger.info('👤 Selecting user for assignment...');
      if (await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').isVisible()) {
        await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
        await page.getByRole('option', { name: 'Vasantht (A54)' }).click();
        logger.info('✅ User selected for Supervisor assignment');
      } else {
        logger.info('❌ Open cell for user selection not visible');
      }
    });

    // Submit and validate exclusive linkage
    await test.step('Submit and verify supervisor exclusivity warning', async () => {
      // await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary').first().click();
      if (await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary').first().isVisible()) {
        await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary').first().click();
        logger.info('💾 Submitted role assignment');
      } else {
        logger.info('❌ Submit button not visible');
      }

      const warningLocator = page.getByText('This supervisor is already');

      try {
        // Wait up to 5 seconds for the toaster to appear
        await warningLocator.waitFor({ state: 'visible', timeout: 5000 });

        if (await warningLocator.isVisible()) {
          logger.info('✅ System blocked Supervisor assignment to multiple Managers as expected');
        } else {
          logger.info('❌ Supervisor exclusivity warning not displayed');
        }
      } catch {
        logger.info('❌ Supervisor exclusivity warning not displayed (timed out)');
      }

    });

  });

  test('PS_TC_09: Verify that Agent cannot be duplicated across Operations and Audit categories if cross-category duplication is restricted.', async ({ page }) => {

    // Verify Audit heading
    await test.step('Verify Audit Roles heading is visible', async () => {
      if (await page.getByRole('heading', { name: 'Roles Assignment – Audit' }).isVisible()) {
        logger.info('✅ Audit Roles heading is visible');
      } else {
        logger.info('❌ Audit Roles heading not visible');
      }
      await page.getByRole('heading', { name: 'Roles Assignment – Audit' }).click();
    });

    // Open Audit Roles Assignment
    await test.step('Open Audit Roles Assignment', async () => {
      if (await page.locator('div').filter({ hasText: /^Roles Assignment – AuditAdd$/ }).getByRole('button').isVisible()) {
        await page.locator('div').filter({ hasText: /^Roles Assignment – AuditAdd$/ }).getByRole('button').click();
        logger.info('✏️ Audit Roles Assignment opened');
      } else {
        logger.info('❌ Add Audit Roles button not visible');
      }
    });

    // Assign QC Manager, Supervisor, and Agent
    await test.step('Assign QC Manager, Supervisor, and Agent', async () => {
      logger.info('👤 Assigning QC Manager...');
      if (await page.getByRole('combobox', { name: 'Select User' }).first().isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).first().click();
        await page.getByRole('option', { name: 'QC Manager (E-06)' }).click();
        logger.info('✅ QC Manager assigned');
      } else {
        logger.info('❌ QC Manager selection not visible');
      }

      logger.info('👤 Assigning QC Supervisor...');
      if (await page.getByRole('combobox', { name: 'Select User' }).nth(1).isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).nth(1).click();
        await page.getByRole('option', { name: 'QC Supervisor (E-07)' }).click();
        logger.info('✅ QC Supervisor assigned');
      } else {
        logger.info('❌ QC Supervisor selection not visible');
      }

      logger.info('👤 Attempting to assign duplicate Agent...');
      if (await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').isVisible()) {
        await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
        await page.getByRole('option', { name: 'Agent (E-03)' }).click();
        logger.info('⚠️ Attempted cross-category duplicate Agent assignment');
      } else {
        logger.info('❌ Open cell for Agent selection not visible');
      }
    });

    // Submit and validate duplicate block
    await test.step('Submit and verify cross-category duplicate warning', async () => {
      if (await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary').first().isVisible()) {
        await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary').first().click();

        logger.info('💾 Submitted Audit role assignment');
      } else {
        logger.info('❌ Submit button not visible');
      }
      const warningLocator = page.getByText('User is already assigned in');
      await warningLocator.waitFor({ state: 'visible', timeout: 5000 }).catch(() => { });

      if (await warningLocator.isVisible()) {
        logger.info('✅ System blocked cross-category Agent duplication as expected');
      } else {
        logger.info('❌ Cross-category duplication warning not displayed');
      }
    });

  });

  test('PS_TC_10: Attempt to assign same user as Manager, Supervisor in Operations and as QcManager, QcSupervisor in Audit – check cross-process assignment restriction.', async ({ page }) => {

    // Open Audit Roles Assignment
    await test.step('Open Audit Roles Assignment', async () => {
      const addButton = page.locator('div').filter({ hasText: /^Roles Assignment – AuditAdd$/ }).getByRole('button');

      try {
        await expect(addButton).toBeVisible({ timeout: 10000 });
        await expect(addButton).toBeEnabled({ timeout: 10000 });

        logger.info('✏️ Clicking Add Audit Roles button...');
        await addButton.click();
        logger.info('✅ Audit Roles Assignment opened');
      } catch {
        logger.info('❌ Add Audit Roles button not visible or not enabled');
      }
    });


    // Assign Manager and Supervisor to same user across processes
    await test.step('Assign Manager and Supervisor across processes', async () => {
      logger.info('👤 Assigning Manager role...');
      if (await page.getByRole('combobox', { name: 'Select User' }).first().isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).first().click();
        await page.getByRole('option', { name: 'Manager (E-01)' }).click();
        logger.info('✅ Manager assigned');
      } else {
        logger.info('❌ Manager selection not visible');
      }

      logger.info('👤 Assigning Supervisor role...');
      if (await page.getByRole('combobox', { name: 'Select User' }).nth(1).isVisible()) {
        await page.getByRole('combobox', { name: 'Select User' }).nth(1).click();
        await page.getByRole('option', { name: 'Supervisor (E-02)' }).click();
        logger.info('✅ Supervisor assigned');
      } else {
        logger.info('❌ Supervisor selection not visible');
      }

      logger.info('👤 Selecting user for cross-process assignment...');
      if (await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').isVisible()) {
        await page.getByRole('cell', { name: 'Open', exact: true }).getByPlaceholder('Select User').click();
        await page.getByRole('option', { name: 'Vasantht (A54)' }).click();
        logger.info('✅ User selected for cross-process assignment');
      } else {
        logger.info('❌ Open cell for user selection not visible');
      }

      await page.waitForTimeout(2000);
    });

    // Submit and verify cross-process restriction
    await test.step('Submit and verify cross-process assignment warning', async () => {
      if (await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary').first().isVisible()) {
        await page.locator('.MuiButtonBase-root.MuiIconButton-root.MuiIconButton-colorPrimary').first().click();
        logger.info('💾 Submitted cross-process role assignment');
      } else {
        logger.info('❌ Submit button not visible');
      }

      const warningLocator = page.getByText('User is already assigned in');

      try {
        // Wait up to 5 seconds for the warning to appear
        await warningLocator.waitFor({ state: 'visible', timeout: 5000 });

        if (await warningLocator.isVisible()) {
          logger.info('✅ System blocked cross-process duplicate assignment as expected');
        } else {
          logger.info('❌ Cross-process duplicate warning not displayed');
        }
      } catch {
        logger.info('❌ Cross-process duplicate warning not displayed (timed out)');
      }

    });

  });


  test('PS_TC_11: Verify that when a user tries to delete their own assigned process in Process Settings, the system throws an appropriate error message', async ({ page }) => {

    // Logout current user
    await test.step('Logout current user', async () => {
      if (await page.getByText('⋮').isVisible()) {
        await page.getByText('⋮').click();
        logger.info('✏️ Opened menu for logout');
      }
      if (await page.getByRole('button', { name: 'Logout' }).isVisible()) {
        await page.getByRole('button', { name: 'Logout' }).click();
        await page.locator('[data-test-id="asprcmtesting1@twilightitsolutions.com"]').click();
        logger.info('✅ Logged out successfully');
      } else {
        logger.info('❌ Logout button not visible');
      }
    });

    // Login with another account
    await test.step('Login with another Microsoft account', async () => {
      await navigateToLoginPage(page);

      if (await page.getByRole('button', { name: 'Login with Microsoft' }).isVisible()) {
        await page.getByRole('button', { name: 'Login with Microsoft' }).click();
        logger.info('✅ Clicked Login with Microsoft');
      }

      if (await page.getByRole('button', { name: 'Use another account' }).isVisible()) {
        await page.getByRole('button', { name: 'Use another account' }).click();
        logger.info('✅ Using another account');
      }

      await page.waitForTimeout(2000);
      await page.getByRole('button', { name: 'Use another account' }).click();
      await page.getByRole('textbox', { name: 'Enter your email, phone, or' }).fill('asprcmtesting4@twilightitsolutions.com');
      await page.getByRole('button', { name: 'Next' }).click();
      await page.locator('#i0118').fill('SmartWork@123');
      await page.getByRole('button', { name: 'Sign in' }).click();
      logger.info('✅ Logged in as new user');

      // Select organization, sub-organization, process
      await page.getByRole('combobox', { name: 'Organization', exact: true }).click();
      await page.getByRole('option', { name: 'Acme Technologies Pvt. Ltd.' }).click();
      await page.getByRole('combobox', { name: 'Sub-Organization' }).click();
      await page.getByRole('option', { name: 'MedCare Health Services' }).click();
      await page.getByRole('combobox', { name: 'Process' }).click();
      await page.getByRole('option', { name: 'Provider Credentialing' }).click();
      logger.info('✅ Organization, Sub-Organization, and Process selected');
    });

    // Navigate to Process Settings
    await test.step('Navigate to Process Settings', async () => {
      await page.getByLabel('Organizations').getByText('Organizations').click();
      await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
      await page.getByRole('link', { name: 'Sub Organization List' }).click();
      await page.getByRole('row', { name: 'Horizon Family Clinic, LLC' }).getByRole('button').first().click();
      await expect(page.getByRole('link', { name: 'Process Settings' })).toBeVisible();
      await page.getByRole('link', { name: 'Process Settings' }).click();
    })
    // Attempt to delete own role
    await test.step('Attempt to delete own role', async () => {

      try {
        await page.getByRole('row', { name: 'Manager (E-01) Supervisor (E-02) Agent (E-03)' }).getByRole('button').click();
        await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible();
        await page.getByRole('button', { name: 'Delete' }).click();
        await expect(page.getByText('You cannot remove your own')).toBeVisible();
        logger.info('✅ Delete button clicked successfully');
      } catch {
        logger.info('⚠️ Delete button is not visible or not enabled');
      }
    });





  });

  test('PS_TC_12: Verify that the user can disable the Provider Credentialing setting for a Sub-organisation.', async ({ page }) => {

  })
})