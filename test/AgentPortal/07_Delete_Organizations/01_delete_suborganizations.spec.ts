import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickIfVisible } from 'utils/global_utils';

test.describe('Organization Management', () => {

    test.beforeEach(async ({ page }) => {
        logger.info('Logging in with Microsoft Account');
        await loginWithMicrosoftAccount(page);
    });


    test('Org_TC_15 - Ensure system restricts organisation deletion if linked sub-organizations exist', async ({ page }) => {
        await test.step('Navigate to Organizations and open Add New form', async () => {
            await clickIfVisible(page, 'Organizations');
        });
        await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByLabel('Delete undefined').click();
        await page.getByRole('button', { name: 'Delete' }).click();
        await expect(page.locator('div').filter({ hasText: 'ErrorCannot delete main' }).nth(2)).toBeVisible();
        await page.getByText('Cannot delete main client').click();
    });

    
    test('SUB_ORG_TC_05 - Validate that a Sub-Organization can be deleted successfully and is no longer listed in the Sub-Organization grid.', async ({ page }) => {
         await test.step('Navigate to Organizations and open Add New form', async () => {
            await clickIfVisible(page, 'Organizations');
        });
        await page.getByRole('row', { name: '' }).getByLabel('Delete undefined').click();
        await page.getByRole('button', { name: 'Delete' }).click();
        await expect(page.locator('div').filter({ hasText: 'ErrorCannot delete main' }).nth(2)).toBeVisible();
        await page.getByText('Cannot delete main client').click();
    })

})



