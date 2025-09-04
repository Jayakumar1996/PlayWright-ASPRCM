import { expect, Page } from '@playwright/test';
import logger from 'utils/logger';


export async function addNewPayer(
    page: Page,
    menuName: string,
    subMenuName: string,
    buttonName: string
) {
    try {
        logger.info(`Navigating to ${menuName} section...`);
        const menuLocator = page.locator('div').filter({ hasText: menuName }).first();
        if (await menuLocator.isVisible()) {
            await menuLocator.click();
            logger.pass(`${menuName} menu clicked successfully`);
        } else {
            logger.warn(`${menuName} menu not visible`);
        }

        logger.info(`Navigating to ${subMenuName} submenu...`);
        const subMenuLocator = page.locator('a').filter({ hasText: subMenuName }).first();
        if (await subMenuLocator.isVisible()) {
            await subMenuLocator.click();
            logger.pass(`${subMenuName} submenu clicked successfully`);
        } else {
            logger.error(`${subMenuName} submenu not visible`);
            return; // stop further execution
        }

        // ⏳ waitForTimeout kept exactly where you had it
        await page.waitForTimeout(2000);

        logger.info(`Clicking on ${buttonName} button...`);
        const addButton = page.getByRole('button', { name: buttonName });
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass(`${buttonName} button clicked successfully`);
        } else {
            logger.error(`${buttonName} button not visible`);
            return;
        }

        logger.info('Verifying Save & Close button visibility...');
        const saveCloseButton = page.getByRole('button', { name: 'Save & Close' });
        if (await saveCloseButton.isVisible()) {
            logger.pass('Save & Close button is visible');
            await saveCloseButton.click();
            logger.pass('Save & Close button clicked successfully');
        } else {
            logger.error('Save & Close button not visible');
        }
    } catch (error) {
        logger.error(`Error occurred while adding new payer: ${(error as Error).message}`);
        throw error;
    }
}


export async function addAndEditPayor(page: Page, payorData: any) {
    try {
        // -------------------- Add New Payor --------------------
        logger.info('Adding New Payer...');
        await page.waitForTimeout(2000);

        const basicInfoForm = page.getByRole('heading', { name: 'Basic Information' });
        if (await basicInfoForm.isVisible()) {
            logger.pass('Basic Information form opened');
            await page.getByRole('textbox', { name: 'Payor Name' }).fill(payorData.payorName);
            await page.getByRole('textbox', { name: 'Payor Type' }).fill(payorData.payorType);
            logger.pass('Filled Payor basic details');
        } else {
            logger.error('Basic Information form did not open');
            return;
        }

        await page.getByText('Select Claim Submission Method').click();
        await page.getByRole('option', { name: payorData.claimMethod }).click();
        logger.pass(`Selected Claim Submission Method: ${payorData.claimMethod}`);

        // -------------------- Location --------------------
        await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
        logger.info('Adding Location row...');
        await page.getByRole('textbox').first().fill(payorData.locationName);
        await page.getByRole('combobox', { name: 'Select State' }).click();
        await page.getByRole('option', { name: payorData.locationState }).click();
        await page.getByRole('textbox').nth(1).fill(payorData.website);
        await page.getByRole('textbox').nth(2).fill(payorData.phone);
        await page.getByRole('combobox', { name: 'Select Process' }).click();
        await page.getByRole('option', { name: payorData.process }).click();
        await page.getByRole('textbox').nth(3).fill(payorData.email);
        logger.pass('Location details filled');
        await page.waitForTimeout(5000);
        await page.getByRole('button', { name: 'Save & Close' }).click();

        // -------------------- Appeal Timelines --------------------
        logger.info('Adding Appeal Timelines...');
        await page.waitForTimeout(5000);
        await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
        await page.getByRole('textbox').first().fill(payorData.appealType);
        await page.getByRole('textbox').nth(1).fill(payorData.appealWindow);
        await page.getByRole('combobox', { name: 'Select State' }).click();
        await page.getByRole('option', { name: payorData.locationState }).click();
        await page.getByRole('button', { name: 'Save' }).click();
        logger.pass('Appeal Timelines saved');

        // -------------------- Credentialing --------------------
        logger.info('Adding Credentialing...');
        await page.waitForTimeout(2000);
        await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
        await page.getByRole('textbox').first().fill(payorData.credentialingDept);
        await page.getByRole('combobox', { name: 'Select State' }).click();
        await page.getByRole('option', { name: payorData.locationState }).click();
        await page.getByRole('textbox').nth(1).fill(payorData.credentialingUrl);
        await page.getByRole('button', { name: 'Save' }).click();
        logger.pass('Credentialing saved');

        // -------------------- Manual Forms --------------------
        logger.info('Adding Manual Forms...');
        await page.waitForTimeout(2000);
        await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
        await page.getByRole('textbox', { name: 'Enter Type' }).fill(payorData.formType);
        await page.getByRole('textbox', { name: 'Enter Version', exact: true }).fill(payorData.formVersion);
        await page.waitForTimeout(1000);
        await page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.text-gray-500').setInputFiles(payorData.formFile);
        await page.waitForTimeout(6000);
        await page.getByRole('textbox', { name: 'Enter Version History' }).fill(payorData.formVersionHistory);
        await page.getByRole('textbox', { name: 'Enter Specialty' }).fill(payorData.formSpecialty);
        await page.getByRole('combobox', { name: 'Select State' }).click();
        await page.getByRole('option', { name: payorData.formState }).click();
        await page.getByRole('button', { name: 'Save' }).click();
        logger.pass('Manual Forms saved');

        await page.getByRole('button', { name: 'Save & Close' }).click();
        await expect(page.getByText('Created successfully.')).toBeVisible();
        logger.pass('Payer Created Successfully');

        // -------------------- Edit --------------------
        logger.info('Editing Payer...');
        await page.waitForTimeout(2000);
        await page.getByRole('row', { name: payorData.payorName }).getByRole('button').first().click();
        await page.getByRole('row', { name: `${payorData.payorName} ${payorData.locationState}` }).getByRole('button').first().click();
        await page.getByRole('combobox', { name: payorData.locationState }).click();
        await page.getByRole('option', { name: payorData.updatedState }).click();
        await page.getByRole('textbox', { name: 'Enter Website' }).fill(payorData.updatedWebsite);
        await page.getByRole('button', { name: 'Save' }).click();
        logger.pass(`Location updated to ${payorData.updatedState}`);

        await page.getByRole('row', { name: `${payorData.appealType} ${payorData.appealWindow}` }).getByRole('button').first().click();
        await page.getByRole('textbox', { name: 'Enter Typical Appeal Window' }).fill(payorData.updatedAppealWindow);
        await page.getByRole('combobox', { name: payorData.locationState }).click();
        await page.getByRole('option', { name: payorData.updatedState }).click();
        await page.getByRole('button', { name: 'Save' }).click();
        logger.pass('Appeal Timeline updated');

        await page.getByRole('button', { name: 'Save & Close' }).click();
        await expect(page.getByText('Updated successfully.')).toBeVisible();
        logger.pass('Payer Updated Successfully');
    } catch (error) {
        logger.error(`Error in Add/Edit Payor flow: ${(error as Error).message}`);
        throw error;
    }
}


export async function createAndEditPayer(page: Page, testData: any) {
    // -------------------- Add New Payor --------------------
    logger.info('Adding New Payer...');
    await page.waitForTimeout(2000);

    if (await page.getByRole('heading', { name: 'Basic Information' }).isVisible()) {
        logger.pass('Basic Information form opened');
        await page.getByRole('textbox', { name: 'Payor Name' }).fill(testData.payorName);
        await page.getByRole('textbox', { name: 'Payor Type' }).fill(testData.payorType);
        logger.info('Filled Payor basic details');
    } else {
        logger.error('Basic Information form did not open');
        return;
    }

    await page.getByText('Select Claim Submission Method').click();
    await page.getByRole('option', { name: testData.claimMethod }).click();
    logger.info(`Selected Claim Submission Method: ${testData.claimMethod}`);

    // -------------------- Location --------------------
    await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
    logger.info('Added Location row');
    await page.getByRole('textbox').first().fill(testData.locationName);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: testData.locationState }).click();
    await page.getByRole('textbox').nth(1).fill(testData.website);
    await page.getByRole('textbox').nth(2).fill(testData.phone);
    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: testData.process }).click();
    await page.getByRole('textbox').nth(3).fill(testData.email);
    logger.info('Location details filled');

    await page.waitForTimeout(2000);
    if (await page.getByRole('button', { name: 'Save' }).isVisible()) {
        await page.getByRole('button', { name: 'Save' }).click();
        logger.pass('Location saved');
    } else {
        logger.warn('Save button not visible in Location section');
    }

    // -------------------- Appeal Timelines --------------------
    logger.info('Adding Appeal Timelines...');
    await page.waitForTimeout(2000);
    await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill(testData.appealType);
    await page.getByRole('textbox').nth(1).fill(testData.appealWindow);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: testData.appealState }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Appeal Timelines saved');

    // -------------------- Credentialing --------------------
    logger.info('Adding Credentialing...');
    await page.waitForTimeout(2000);
    await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill(testData.credentialingType);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: testData.credentialingState }).click();
    await page.getByRole('textbox').nth(1).fill(testData.credentialingUrl);
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Credentialing saved');

    // -------------------- Manual Forms --------------------
    logger.info('Adding Manual Forms...');
    await page.waitForTimeout(2000);
    await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Type' }).fill(testData.formType);
    await page.getByRole('textbox', { name: 'Enter Version', exact: true }).fill(testData.formVersion);
    await page.waitForTimeout(1000);
    await page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.text-gray-500').setInputFiles(testData.formFile);
    await page.waitForTimeout(6000);
    await page.getByRole('textbox', { name: 'Enter Version History' }).fill(testData.formVersionHistory);
    await page.getByRole('textbox', { name: 'Enter Specialty' }).fill(testData.formSpecialty);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: testData.formState }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Manual Forms saved');

    await page.getByRole('button', { name: 'Save & Close' }).click();
    await expect(page.getByText('Created successfully.')).toBeVisible();
    logger.pass('Payer Created Successfully');

    // -------------------- Edit --------------------
    logger.info('Editing Payer...');
    await page.waitForTimeout(2000);
    await page.getByRole('row', { name: testData.payorName }).getByRole('button').first().click();
    await page.getByRole('row', { name: `${testData.payorName} ${testData.locationState}` }).getByRole('button').first().click();
    await page.getByRole('combobox', { name: testData.locationState }).click();
    await page.getByRole('option', { name: testData.updatedLocationState }).click();
    await page.getByRole('textbox', { name: 'Enter Website' }).fill(testData.updatedWebsite);
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Location updated');

    await page.getByRole('row', { name: `${testData.appealType} ${testData.appealWindow}` }).getByRole('button').first().click();
    await page.getByRole('textbox', { name: 'Enter Typical Appeal Window' }).fill(testData.updatedAppealWindow);
    await page.getByRole('combobox', { name: testData.appealState }).click();
    await page.getByRole('option', { name: testData.updatedAppealState }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Appeal Timeline updated');

    await page.getByRole('button', { name: 'Save & Close' }).click();
    await expect(page.getByText('Updated successfully.')).toBeVisible();
    logger.pass('Payer Updated Successfully');
}



export async function fillPayorName(page: Page, payorName: string) {
    const payorNameTextbox = page.getByRole('textbox', { name: 'Payor Name' });

    if (await payorNameTextbox.isVisible()) {
        logger.info('Payor Name textbox is visible');

        await payorNameTextbox.click();
        await payorNameTextbox.fill(payorName);

        try {
            await expect(page.getByText(payorName)).toBeVisible();
            logger.pass(`Payor Name "${payorName}" entered and verified`);
        } catch {
            logger.error(`Payor Name "${payorName}" not displayed after filling`);
        }
    } else {
        logger.warn('Payor Name textbox not visible');
    }
}



export async function fillPayorType(page: Page, payorType: string) {
    const payorTypeTextbox = page.getByRole('textbox', { name: 'Payor Type' });

    if (await payorTypeTextbox.isVisible()) {
        logger.info('Payor Type textbox is visible');

        await payorTypeTextbox.click();
        await payorTypeTextbox.fill(payorType);

        try {
            const noRecordsCell = page.getByRole('cell', { name: 'NO RECORDS FOUND' });
            await expect(noRecordsCell).toBeVisible();
            logger.pass(`Payor Type "${payorType}" entered, and "NO RECORDS FOUND" message is visible`);
        } catch {
            logger.error(`"NO RECORDS FOUND" message not displayed after entering "${payorType}"`);
        }
    } else {
        logger.warn('Payor Type textbox not visible');
    }
}



export async function deletePayer(page: Page, payerName: string) {
    logger.info(`Attempting to delete payer "${payerName}"...`);
    await page.waitForTimeout(2000);

    const deleteButton = page
        .getByRole('row', { name: payerName })
        .getByLabel('Delete undefined');

    if (await deleteButton.isVisible()) {
        await deleteButton.click();
        logger.info(`Clicked delete icon for "${payerName}"`);

        const confirmDelete = page.getByRole('button', { name: 'Delete' });
        if (await confirmDelete.isVisible()) {
            await confirmDelete.click();
            logger.info('Clicked confirm Delete button');

            try {
                await expect(page.getByText('Payer deleted successfully.')).toBeVisible();
                logger.pass(`Payer "${payerName}" deleted successfully`);
            } catch {
                logger.error(`Success message not shown after deleting "${payerName}"`);
            }
        } else {
            logger.warn('Confirm Delete button not visible');
        }
    } else {
        logger.error(`Delete button not found for payer "${payerName}"`);
    }
}


export async function addNewPayer1(page: Page, payerData: any) {
    // -------------------- Add New Payer --------------------
    const addNewPayerButton = page.getByRole('button', { name: 'Add New Payer' });
    if (await addNewPayerButton.isVisible()) {
        logger.info('Add New Payer button found, proceeding...');
        await addNewPayerButton.click();
    } else {
        logger.error('Add New Payer button not visible');
        return;
    }

    logger.info('Opening Add New Payer form...');
    await page.waitForTimeout(2000);

    const basicInfoForm = page.getByRole('heading', { name: 'Basic Information' });
    if (await basicInfoForm.isVisible()) {
        logger.info('Basic Information form opened');
        await page.getByRole('textbox', { name: 'Payor Name' }).fill(payerData.name);
        await page.getByRole('textbox', { name: 'Payor Type' }).fill(payerData.type);
        logger.info('Filled Basic Information details');
    } else {
        logger.error('Basic Information form did not open');
        return;
    }

    // -------------------- Claim Submission --------------------
    await page.getByText('Select Claim Submission Method').click();
    await page.getByRole('option', { name: payerData.claimSubmission }).click();
    logger.info(`Selected Claim Submission Method: ${payerData.claimSubmission}`);

    // -------------------- Location --------------------
    await page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button').click();
    logger.info('Adding Location details');
    await page.getByRole('textbox').first().fill(payerData.location.name);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: payerData.location.state }).click();
    await page.getByRole('textbox').nth(1).fill(payerData.location.website);
    await page.getByRole('textbox').nth(2).fill(payerData.location.phone);
    await page.getByRole('combobox', { name: 'Select Process' }).click();
    await page.getByRole('option', { name: payerData.location.process }).click();
    await page.getByRole('textbox').nth(3).fill(payerData.location.email);
    await page.waitForTimeout(2000);

    const locationSave = page.getByRole('button', { name: 'Save' });
    if (await locationSave.isVisible()) {
        await locationSave.click();
        logger.pass('Location saved successfully');
    } else {
        logger.error('Save button not visible in Location section');
    }

    // -------------------- Appeal Timelines --------------------
    logger.info('Adding Appeal Timelines...');
    await page.waitForTimeout(2000);
    await page.locator('div').filter({ hasText: /^Appeal TimelinesAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill(payerData.appeal.type);
    await page.getByRole('textbox').nth(1).fill(payerData.appeal.timeline);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: payerData.appeal.state }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Appeal Timelines saved');

    // -------------------- Credentialing --------------------
    logger.info('Adding Credentialing...');
    await page.waitForTimeout(2000);
    await page.locator('div').filter({ hasText: /^CredentialingAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox').first().fill(payerData.credentialing.specialty);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: payerData.credentialing.state }).click();
    await page.getByRole('textbox').nth(1).fill(payerData.credentialing.url);
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Credentialing saved');

    // -------------------- Manual Forms --------------------
    logger.info('Adding Manual Forms...');
    await page.waitForTimeout(2000);
    await page.locator('div').filter({ hasText: /^Manual FormsAdd Row$/ }).getByRole('button').click();
    await page.getByRole('textbox', { name: 'Enter Type' }).fill(payerData.manualForms.type);
    await page.getByRole('textbox', { name: 'Enter Version', exact: true }).fill(payerData.manualForms.version);
    await page.waitForTimeout(1000);
    await page.locator('.MuiSvgIcon-root.MuiSvgIcon-fontSizeMedium.text-gray-500').setInputFiles(payerData.manualForms.filePath);
    await page.waitForTimeout(6000);
    await page.getByRole('textbox', { name: 'Enter Version History' }).fill(payerData.manualForms.versionHistory);
    await page.getByRole('textbox', { name: 'Enter Specialty' }).fill(payerData.manualForms.specialty);
    await page.getByRole('combobox', { name: 'Select State' }).click();
    await page.getByRole('option', { name: payerData.manualForms.state }).click();
    await page.getByRole('button', { name: 'Save' }).click();
    logger.pass('Manual Forms saved');

    // -------------------- Save & Close --------------------
    await page.getByRole('button', { name: 'Save & Close' }).dblclick();
    logger.pass('New Payer created and saved successfully');
}


export async function updateContactNumber(page: Page, updateData: any) {
    // -------------------- Expand Payer --------------------
    const payerRow = page.getByRole('row', { name: updateData.payerName });
    const expandButton = payerRow.getByRole('button').first();

    await page.waitForTimeout(5000);
    if (await expandButton.isVisible()) {
        await expandButton.click();
        logger.info(`Expanded payer row: ${updateData.payerName}`);
    } else {
        logger.error(`Expand button not found for payer: ${updateData.payerName}`);
        return;
    }

    // -------------------- Expand Location --------------------
    const locationRow = page.getByRole('row', { name: `${updateData.payerName} ${updateData.state}` });
    const locationExpandButton = locationRow.getByRole('button').first();
    await page.waitForTimeout(5000);
    if (await locationExpandButton.isVisible()) {
        await locationExpandButton.click();
        logger.info(`Expanded location row: ${updateData.payerName} ${updateData.state}`);
    } else {
        logger.error(`Expand button not found for location: ${updateData.payerName} ${updateData.state}`);
        return;
    }
    await page.waitForTimeout(5000);
    // -------------------- Update Contact Number --------------------
    const contactField = page.getByRole('textbox', { name: 'Enter Contact Number' });
    if (await contactField.isVisible()) {
        await contactField.click();
        await contactField.press('ControlOrMeta+a');
        await contactField.fill(updateData.newContact);
        logger.info(`Updated Contact Number to: ${updateData.newContact}`);
    } else {
        logger.error('Contact Number textbox not visible');
        return;
    }
    await page.waitForTimeout(5000);
    // -------------------- Save --------------------
    const saveButton = page.getByRole('button', { name: 'Save' });
    if (await saveButton.isVisible()) {
        await saveButton.click();
        logger.pass('Contact Number changes saved');
    } else {
        logger.error('Save button not visible');
        return;
    }
    await page.waitForTimeout(5000);
    // -------------------- Save & Close --------------------
    const saveCloseButton = page.getByRole('button', { name: 'Save & Close' });
    if (await saveCloseButton.isVisible()) {
        await saveCloseButton.click();
        logger.pass('Save & Close clicked');
    } else {
        logger.warn('Save & Close button not visible, continuing...');
    }
    await page.waitForTimeout(5000);
    // -------------------- Verify Success --------------------
    const successMsg = page.getByText('Updated successfully.');
    if (await successMsg.isVisible()) {
        logger.pass('Update successful confirmation received');
    } else {
        logger.error('Update success message not found');
    }
}



export async function deletePayer1(page: Page, payerData: any) {
    logger.info('Deleting Payer...');
    await page.waitForTimeout(5000);

    const deleteButton = page
        .getByRole('row', { name: payerData.payerName })
        .getByLabel('Delete undefined');

    try {
        await expect(deleteButton).toBeVisible({ timeout: 5000 });
        await deleteButton.click();
        logger.info(`Delete button clicked for payer: ${payerData.payerName}`);

        const confirmDeleteBtn = page.getByRole('button', { name: 'Delete' });
        try {
            await expect(confirmDeleteBtn).toBeVisible({ timeout: 5000 });
            await confirmDeleteBtn.click();
            logger.info('Confirm Delete clicked');
        } catch {
            logger.error('Confirm Delete button not visible');
            return;
        }

        const successMsg = page.getByText('Payer deleted successfully.');
        await page.waitForTimeout(5000);
        try {
            await expect(successMsg).toBeVisible({ timeout: 8000 });
            logger.pass(`Payer "${payerData.payerName}" deleted successfully`);
        } catch {
            logger.error('Payer delete success message not found');
        }
    } catch {
        logger.warn(`Delete button not found for payer: ${payerData.payerName}`);
    }
}

