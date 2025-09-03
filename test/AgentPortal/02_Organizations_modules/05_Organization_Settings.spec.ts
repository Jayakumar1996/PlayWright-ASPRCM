import { test, expect } from '@playwright/test';
import { clientBaseURL } from 'playwright.config';
import { loginWithMicrosoftAccount, loginWithMicrosoftAnotherAccount, logoutUser, navigateToLoginPage, selectOrgSubOrgProcess } from 'utils/AgentPortal_utils/authUtils';
import { clickLinkIfVisible } from 'utils/AgentPortal_utils/Masters_utils/actionAndStatus_utils';
import { checkCLIAFieldState, checkRadioByLabel, clickButtonAndVerifySuccess, clickEditButton1, clickLinkIfVisibleTrue, deleteSubOrgUser, editCLIANumberAndSubmit, fillSubOrgUserForm, selectDateByNumber, selectDateWithNavigation, verifySubOrgUserInTable } from 'utils/AgentPortal_utils/Organization_utils/organization_settings_utils';
import { openSubOrganizationList } from 'utils/AgentPortal_utils/Organization_utils/sub_organization_utils';
import { verifyInitialPageElements, performLoginViaAuthenticatorApp, enterTOTPInTwoFactorAuthentication } from 'utils/ClientPortal_utils/clientAuthUtils';
import { clickIfVisible, selectTodayDate, clickSectionalSaveButton, clickAddButton, validateTableContains, clickEditButton } from 'utils/global_utils';
import logger from 'utils/logger';

test.describe('Organization Settings tests', () => {

  test.beforeEach(async ({ page }) => {
    console.log('Logging in with Microsoft Account');
    await loginWithMicrosoftAccount(page);
    await clickIfVisible(page, 'Organizations');
    await page.waitForTimeout(2000);
    await page.locator("//div[@role='combobox' and @aria-labelledby='page-size-label']").click();
    await page.waitForTimeout(2000);
    await page.locator("//li[@role='option' and text()='100']").click();
    await page.waitForTimeout(2000);
    await clickEditButton(page, "profile Acme Technologies Pvt");
    await openSubOrganizationList(page);
    await page.waitForTimeout(2000);
    await clickEditButton(page, "MedCare Health Services");
    await clickLinkIfVisibleTrue(page, 'Settings');


  });

  test('TC_ORGSET_001, 004: Verify adding new Org/Sub-Org user', async ({ page }) => {

    await clickAddButton(page, 'Add New Sub Organization Users');
    await fillSubOrgUserForm(page, {
      name: 'Mani G',
      email: 'mg@yopmail.com',
      employeeId: 'A_01',
      role: 'Sub Admin'
    });

    // await expect(page.getByText('Mani G')).toBeVisible();
    await verifySubOrgUserInTable(page, {
      name: 'Mani G',
      email: 'mg@yopmail.com',
      status: 'Active'
    });

  })

  test('TC_ORGSET_002: Verify editing Org/Sub-Org user details', async ({ page }) => {

    await clickEditButton1(page);
    await fillSubOrgUserForm(page, {
      name: 'Manikandan G'  // Only update name, other fields remain unchanged
    });
    await validateTableContains(page, 'tbody', 'Manikandan G');
  })


  test('TC_ORGSET_006, 008: Verify disabling login access restricts Org/Sub-Org user login', async ({ page }) => {
    await checkRadioByLabel(page, 'Access to Organization PortalYesNo', 'No');
    await checkRadioByLabel(page, 'Organization Profile Edit AccessYesNo', 'No');
    await clickButtonAndVerifySuccess(page, 'Submit', 'Success');
    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');

    await test.step('Navigate to client portal and login', async () => {
      logger.info('Navigating to client portal and performing login...');
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      logger.info('Portal access is not enabled for your organization');
    })

  })

  test('TC_ORGSET_005, 007: Verify enabling login access allows org/Sub-Org users to log in', async ({ page }) => {
    await checkRadioByLabel(page, 'Access to Organization PortalYesNo', 'Yes');
    await checkRadioByLabel(page, 'Organization Profile Edit AccessYesNo', 'Yes');
    // Select 15th of the next month
    // await selectDateWithNavigation(page, 15, true);
await page.locator('//div[@class="MuiPickersSectionList-root MuiPickersInputBase-sectionsContainer css-qnhs2m"]').click();
await page.getByRole('spinbutton', { name: 'Month' }).fill('09');
await page.getByRole('spinbutton', { name: 'Day' }).fill('09');
await page.getByRole('spinbutton', { name: 'Year' }).fill('2025');
    // await selectTodayDate(page);
    // Select 2nd of the current month
    // await selectDateWithNavigation(page, 2);
    await clickButtonAndVerifySuccess(page, 'Submit', 'Success');
    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');

    await test.step('Navigate to client portal and login', async () => {
      logger.info('Navigating to client portal and performing login...');
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
      logger.info('Login successful and initial page verified');
      await editCLIANumberAndSubmit(page, '614325');
    })
  })


  test('TC_ORGSET_010, 009: Verify profile edit access expires after expiry date', async ({ page }) => {

    await selectDateByNumber(page, 2); // selects the 2nd day of the month
    await clickButtonAndVerifySuccess(page, 'Submit', 'Success');
    await page.waitForTimeout(2000)

    await logoutUser(page, 'asprcmtesting4@twilightitsolutions.com');
    await test.step('Navigate to client portal and login', async () => {
      logger.info('Navigating to client portal and performing login...');
      await page.goto(clientBaseURL);
      await verifyInitialPageElements(page);
      await performLoginViaAuthenticatorApp(page, 'jk@yopmail.com');
      await enterTOTPInTwoFactorAuthentication(page, 'LNXGSH36E4NGCSTS');
      logger.info('Login successful and initial page verified');

      const cliaState = await checkCLIAFieldState(page);
      if (cliaState === 'editable') {
        await page.getByPlaceholder('Enter CLIA Number').fill('614325');
      }

      await test.step('Login into application', async () => {
        logger.info('Logging in with Microsoft Account...');
        await navigateToLoginPage(page);
        await page.getByRole('button', { name: 'Login with Microsoft' }).click();
        await page.locator('[data-test-id="asprcmtesting4@twilightitsolutions.com"]').click();
        await page.locator('#i0118').fill('SmartWork@123');
        await page.getByRole('button', { name: 'Sign in' }).click();
        await page.getByRole('button', { name: 'No' }).click();
        await selectOrgSubOrgProcess(page, 'Acme Technologies Pvt. Ltd.', 'MedCare Health Services', 'Provider Credentialing');
      });
      await page.waitForTimeout(2000);
      await clickIfVisible(page, 'Organizations');
      await page.waitForTimeout(2000);
      await page.locator("//div[@role='combobox' and @aria-labelledby='page-size-label']").click();
      await page.waitForTimeout(2000);
      await page.locator("//li[@role='option' and text()='100']").click();
      await page.waitForTimeout(2000);
      await clickEditButton(page, "profile Acme Technologies Pvt");
      await openSubOrganizationList(page);
      await page.waitForTimeout(2000);
      await clickEditButton(page, "MedCare Health Services");
      await clickLinkIfVisibleTrue(page, 'Settings');
      await page.waitForTimeout(2000)

      // Call the function
      await selectTodayDate(page);
      await clickButtonAndVerifySuccess(page, 'Submit', 'Success');
    })
  })

  test('TC_ORGSET_003: Verify deleting Org/Sub-Org user', async ({ page }) => {
    await deleteSubOrgUser(page, 'Manikandan G mg@yopmail.com');
  })



});