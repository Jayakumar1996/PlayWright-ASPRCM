import { Page, expect } from '@playwright/test';
import logger from 'utils/logger';
export async function clickLinkIfVisibleTrue(page: Page, linkName: string) {
    logger.info(`Trying to click link: "${linkName}"`);

    try {
        const link = page.getByRole('link', { name: linkName, exact: true });
        await link.waitFor({ state: 'visible', timeout: 5000 });
        await expect(link).toBeVisible();
        await link.click();
        logger.pass(`Link "${linkName}" clicked successfully`);
    } catch (error: any) {
        logger.error(`Failed to click link "${linkName}". Error: ${error.message}`);
        throw error;
    }
}


interface SubOrgUserData {
    name?: string;
    email?: string;
    employeeId?: string;
    role?: string;
}
export async function fillSubOrgUserForm(page: Page, userData: SubOrgUserData) {
    try {
        logger.info('Filling Sub Organization User form...');
        await page.waitForTimeout(2000);  // Wait for form to be fully interactive
        // Name
        if (userData.name) {
            const nameInput = page.getByRole('textbox').first();
            await nameInput.waitFor({ state: 'visible', timeout: 5000 });
            await nameInput.fill(userData.name);
            logger.pass(`Name set to: "${userData.name}"`);
        } else {
            logger.info('Skipping Name field');
        }

        // Email
        if (userData.email) {
            const emailInput = page.getByRole('textbox').nth(1);
            await emailInput.waitFor({ state: 'visible', timeout: 5000 });
            await emailInput.fill(userData.email);
            logger.pass(`Email set to: "${userData.email}"`);
        } else {
            logger.info('Skipping Email field');
        }

        // Employee ID
        if (userData.employeeId) {
            const empIdInput = page.getByRole('textbox').nth(2);
            await empIdInput.waitFor({ state: 'visible', timeout: 5000 });
            await empIdInput.fill(userData.employeeId);
            logger.pass(`Employee ID set to: "${userData.employeeId}"`);
        } else {
            logger.info('Skipping Employee ID field');
        }

        // Role
        if (userData.role) {
            logger.info(`Selecting Role: "${userData.role}"`);
            await page.getByLabel('', { exact: true }).click();
            const roleOption = page.getByRole('option', { name: userData.role });
            await roleOption.waitFor({ state: 'visible', timeout: 5000 });
            await roleOption.click();
            logger.pass(`Role selected: "${userData.role}"`);
        } else {
            logger.info('Skipping Role selection');
        }

        // Click Save button
        const saveButton = page.getByRole('button', { name: 'Save' });
        await saveButton.waitFor({ state: 'visible', timeout: 5000 });
        await saveButton.click();
        logger.pass('Clicked Save button');

    } catch (error: any) {
        logger.error(`Failed to fill Sub Organization User form. Error: ${error.message}`);
        throw error;
    }
}


// Define a separate type for verification, optional fields only
export interface SubOrgUserVerifyData {
    name?: string;
    email?: string;
    status?: string;
}
export async function verifySubOrgUserInTable(
    page: Page,
    verifyData: SubOrgUserVerifyData
) {
    try {
        logger.info('Verifying Sub Organization User in table...');

        if (verifyData.name) {
            await expect(page.locator('tbody')).toContainText(verifyData.name);
            logger.pass(`Verified Name: "${verifyData.name}" in table`);
        }

        if (verifyData.email) {
            await expect(page.locator('tbody')).toContainText(verifyData.email);
            logger.pass(`Verified Email: "${verifyData.email}" in table`);
        }

        if (verifyData.status) {
            await expect(page.locator('tbody')).toContainText(verifyData.status);
            logger.pass(`Verified Status: "${verifyData.status}" in table`);
        }

    } catch (error: any) {
        logger.error(`Verification failed in table. Error: ${error.message}`);
        throw error;
    }
}
export async function clickEditButton1(page: Page) {
    logger.info(`Attempting to click the first edit button`);
    await page.waitForTimeout(2000);
    try {
        const editButton = page.locator(`(//button[contains(@class,'text-blue-600')])[1]`);
        await editButton.waitFor({ state: 'visible', timeout: 5000 });
        await expect(editButton).toBeVisible();
        await editButton.click();
        logger.pass(`Edit button clicked successfully`);
    } catch (error: any) {
        logger.error(`Failed to click the edit button. Error: ${error.message}`);
        throw error;
    }
}

export async function checkRadioByLabel(page: Page, containerText: string, radioLabel: string) {
    logger.info(`Selecting radio "${radioLabel}" in container "${containerText}"`);
    await page.waitForTimeout(2000)
    try {
        const radio = page
            .locator('div')
            .filter({ hasText: new RegExp(`^${containerText}$`) })
            .getByLabel(radioLabel);

        await radio.waitFor({ state: 'visible', timeout: 5000 });
        await radio.check();
        logger.pass(`Radio "${radioLabel}" in container "${containerText}" checked successfully`);
    } catch (error: any) {
        logger.error(`Failed to check radio "${radioLabel}" in container "${containerText}". Error: ${error.message}`);
        throw error;
    }
    await page.waitForTimeout(2000);
}

export async function clickButtonAndVerifySuccess(page: Page, buttonName: string, successMessage: string) {
    try {
        logger.info(`Clicking button "${buttonName}"`);

        const button = page.getByRole('button', { name: buttonName });
        await button.waitFor({ state: 'visible', timeout: 5000 });
        await button.click();
        logger.pass(`Button "${buttonName}" clicked successfully`);

        logger.info(`Verifying success message: "${successMessage}"`);
        const message = page.getByText(successMessage);
        await message.waitFor({ state: 'visible', timeout: 5000 });
        await expect(message).toBeVisible();
        logger.pass(`Success message "${successMessage}" is visible`);
    } catch (error: any) {
        logger.error(`Failed during click and verify. Error: ${error.message}`);
        throw error;
    }
    await page.waitForTimeout(2000);
}

export async function editCLIANumberAndSubmit(page: Page, cliaNumber: string) {
    try {
        logger.info('Navigating to Organizations section');

        const orgLocator = page.locator('div').filter({ hasText: 'Organizations' }).nth(2);
        await orgLocator.waitFor({ state: 'visible', timeout: 5000 });
        await orgLocator.click();
        logger.pass('Organizations section clicked');

        logger.info(`Editing CLIA Number to "${cliaNumber}"`);
        const cliaInput = page.getByPlaceholder('Enter CLIA Number');
        await cliaInput.waitFor({ state: 'visible', timeout: 5000 });
        await cliaInput.click();
        await cliaInput.press('ControlOrMeta+a'); // Select all existing text
        await cliaInput.fill('');                 // Clear existing value
        await cliaInput.fill(cliaNumber);        // Enter new CLIA
        logger.pass(`CLIA Number set to "${cliaNumber}"`);

        const saveButton = page.getByRole('button', { name: 'Save' });
        await saveButton.waitFor({ state: 'visible', timeout: 5000 });
        await saveButton.click();
        logger.pass('Clicked Save button');

        const errorToast = page.getByText('Permission denied');
        try {
            await errorToast.waitFor({ state: 'visible', timeout: 3000 });
            logger.error('Permission denied toaster appeared after submit.');
        } catch {
            logger.info('Form submitted successfully, no permission error.');
        }
    } catch (error: any) {
        logger.error(`Failed to edit CLIA Number and submit. Error: ${error.message}`);
        throw error;
    }
}

export async function checkCLIAFieldState(page: Page) {
    try {
        logger.info('Navigating to Organizations section');
        await page.waitForTimeout(2000);
        const orgLocator = page.locator('div').filter({ hasText: 'Organizations' }).nth(2);
        await orgLocator.waitFor({ state: 'visible', timeout: 5000 });
        await orgLocator.click();
        logger.pass('Organizations section clicked');

        const cliaField = page.getByPlaceholder('Enter CLIA Number');
        await cliaField.waitFor({ state: 'visible', timeout: 5000 });

        if (await cliaField.isDisabled()) {
            logger.pass('CLIA Number field is disabled');
            return 'disabled';
        } else if ((await cliaField.getAttribute('readonly')) !== null) {
            logger.warn('CLIA Number field is readonly');
            return 'readonly';
        } else {
            logger.warn('CLIA Number field is editable');
            return 'editable';
        }
    } catch (error: any) {
        logger.error(`Failed to check CLIA Number field state. Error: ${error.message}`);
        throw error;
    }
}
export async function selectDateByNumber(page: Page, day: number) {
    try {
        logger.info(`Opening date picker to select day "${day}"`);
        await page.waitForTimeout(2000);
        const dateButton = page.getByRole('button', { name: /Choose date/ });
        await dateButton.waitFor({ state: 'visible', timeout: 5000 });
        await dateButton.click();
        logger.pass('Date picker opened');

        const dayCell = page.getByRole('gridcell', { name: day.toString(), exact: true });
        await dayCell.waitFor({ state: 'visible', timeout: 5000 });
        await dayCell.click();
        logger.pass(`Selected day "${day}" from date picker`);
    } catch (error: any) {
        logger.error(`Failed to select day "${day}" from date picker. Error: ${error.message}`);
        throw error;
    }
}

export async function deleteSubOrgUser(page: Page, rowText: string) {
    try {
        logger.info(`Attempting to delete sub-organization user: "${rowText}"`);
        await page.waitForTimeout(2000);
        const deleteIcon = page
            .getByRole('row', { name: rowText })
            .getByLabel('Delete undefined');

        await deleteIcon.waitFor({ state: 'visible', timeout: 5000 });
        await deleteIcon.click();
        logger.pass(`Clicked delete icon for "${rowText}"`);

        const deleteButton = page.getByRole('button', { name: 'Delete' });
        await deleteButton.waitFor({ state: 'visible', timeout: 5000 });
        await deleteButton.click();
        logger.pass(`Clicked Delete button for "${rowText}"`);

        const successMessage = page.getByText('Sub Organization User Deleted');
        await successMessage.waitFor({ state: 'visible', timeout: 5000 });
        await expect(successMessage).toBeVisible();
        logger.pass(`User "${rowText}" deleted successfully`);
    } catch (error: any) {
        logger.error(`Failed to delete user "${rowText}". Error: ${error.message}`);
        throw error;
    }
}

export async function selectDateWithNavigation(page: Page, day: number, navigateNextMonth: boolean = false) {
    try {
        logger.info('Opening date picker for selecting future date');

        const dateButton = page.getByRole('button', { name: /Choose date/ });
        await dateButton.waitFor({ state: 'visible', timeout: 5000 });
        await dateButton.click();
        logger.pass('Date picker opened');
        await page.waitForTimeout(2000);
        if (navigateNextMonth) {
            const nextMonthButton = page.getByRole('button', { name: 'Next month' });
            await nextMonthButton.waitFor({ state: 'visible', timeout: 5000 });
            await nextMonthButton.click();
            logger.pass('Navigated to next month');
        }

        const dayCell = page.getByRole('gridcell', { name: day.toString(), exact: true });
        await dayCell.waitFor({ state: 'visible', timeout: 5000 });
        await dayCell.click();
        logger.pass(`Selected day "${day}" from date picker`);
    } catch (error: any) {
        logger.error(`Failed to select day "${day}". Error: ${error.message}`);
        throw error;
    }
}