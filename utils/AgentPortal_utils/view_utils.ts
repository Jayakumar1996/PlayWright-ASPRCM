import { Page, expect } from '@playwright/test';
import { uncheckSelectAllColumns, getAllColumnNames, getRandomColumns, checkColumn, saveAndClose, verifyColumnHeaders } from 'utils/global_utils';
import logger from 'utils/logger';

export function generateViewName(prefix: string = 'TestView'): string {
    const timestamp = Date.now(); // unique per run
    return `${prefix}_${timestamp}`;
}

export async function openViewsDropdown(page: Page) {
    await page.locator("(//div[contains(@class,'MuiSelect-select MuiSelect-outlined')])[2]").click();
    // await page.getByText('Default', { exact: true }).click();
    logger.info('Opened views dropdown by clicking Default');
}

export async function getAllViews(page: Page): Promise<string[]> {
    const views = page.locator('//ul[contains(@class, "MuiMenu-list")]/li');
    const count = await views.count();

    logger.info(`Total views found: ${count}`);
    const allNames: string[] = [];

    for (let i = 0; i < count; i++) {
        const name = (await views.nth(i).innerText()).trim();
        allNames.push(name);
        logger.info(`View ${i + 1}: ${name}`);
    }
    return allNames;
}

export async function clickAddView(page: Page) {
    const views = page.locator('//ul[contains(@class, "MuiMenu-list")]/li');
    await views.last().click();
    logger.info('Clicked "+ Add view" option');
}

export async function createView(page: Page, viewName: string) {
    const inputBox = page.locator('header').getByRole('textbox');
    await inputBox.fill(viewName);
    logger.info(`Entered view name: ${viewName}`);

    await page.getByRole('button', { name: 'Create' }).click();
    logger.pass(`Clicked Create → View "${viewName}" created`);
    await page.waitForLoadState('networkidle');
}

export async function cancelViewCreation(page: Page, viewName: string) {
    const inputBox = page.locator('header').getByRole('textbox');
    await inputBox.fill(viewName);
    logger.info(`Entered view name: ${viewName}`);

    await page.getByRole('button', { name: 'Cancel' }).click();
    logger.pass(`Clicked Cancel → View "${viewName}" should not be created`);
}

export async function verifyViewPresent(page: Page, viewName: string, viewsBefore: string[]) {
    await openViewsDropdown(page);
    await page.waitForLoadState('networkidle');
    await page.waitForTimeout(2000);
    const viewsAfter = await getAllViews(page);

    const normalizedBefore = viewsBefore.map(v => v.trim().toLowerCase());
    const normalizedAfter = viewsAfter.map(v => v.trim().toLowerCase());

    const beforeCount = normalizedBefore.filter(v => v === viewName.toLowerCase()).length;
    const afterCount = normalizedAfter.filter(v => v === viewName.toLowerCase()).length;

    expect(afterCount).toBeGreaterThan(beforeCount);

    logger.pass(
        `Verified view "${viewName}" was created. Count increased from ${beforeCount} → ${afterCount} ✅`
    );
}


export async function verifyViewNotPresent(
    page: Page,
    viewName: string,
    viewsBefore: string[]
) {
    await openViewsDropdown(page);
    const viewsAfter = await getAllViews(page);

    const normalizedBefore = viewsBefore.map(v => v.trim().toLowerCase());
    const normalizedAfter = viewsAfter.map(v => v.trim().toLowerCase());

    const beforeCount = normalizedBefore.filter(v => v === viewName.toLowerCase()).length;
    const afterCount = normalizedAfter.filter(v => v === viewName.toLowerCase()).length;

    expect(afterCount).toBe(beforeCount);

    logger.pass(
        `Verified canceled view "${viewName}" was NOT created. Count stayed at ${beforeCount} ✅`
    );
}


export async function verifySelectedView(page: Page, viewName: string) {
    await page.waitForLoadState('networkidle');
    const selectedView = await page
        .locator('(//div[contains(@class,"MuiSelect-select MuiSelect-outlined")])[2]')
        .innerText();

    expect(selectedView.trim()).toBe(viewName);
    logger.pass(`Verified selected view matches created view: "${viewName}" ✅`);
}

export async function clickEditForView(page: Page, testViewName: string) {
    await page.waitForLoadState('networkidle');

    // XPath using testViewName dynamically
    const editIcon = page.locator(
        `//li[.//span[normalize-space(text())='${testViewName}']]//span[@title='Edit View']/*[name()='svg']`
    );

    await expect(editIcon).toBeVisible();
    await editIcon.click();

    logger.info(`Clicked edit button for view "${testViewName}"`);
}


// Update a view name
export async function updateView(page: Page, testViewName: string, newName: string) {
        await openViewsDropdown(page);

    await clickEditForView(page, testViewName);

    const textbox = page.locator('header').getByRole('textbox');
    await textbox.fill(newName);

    await page.getByRole('button', { name: 'Update' }).click();

    logger.pass(`Updated view "${testViewName}" → "${newName}"`);
}

// Delete a view
export async function deleteView(page: Page, testViewName: string) {
    // Step 1: Open the views dropdown
    await openViewsDropdown(page);

    // Step 2: Click edit button for this specific view
    await clickEditForView(page, testViewName);

    // Step 3: Delete the view
    await page.getByRole('button', { name: 'Delete View' }).click();
    await expect(page.getByText('View deleted successfully')).toBeVisible();

    logger.pass(`Deleted view "${testViewName}" successfully ✅`);
}

export async function switchToView(page: Page, viewName: string) {

  const views = page.locator('//ul[contains(@class, "MuiMenu-list")]/li');
    await views.first().click();
    logger.info(`Clicked "default view" option`);

  logger.pass(`Switched to view "${viewName}" successfully`);
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(2000);
}



//Final single code
export async function testViewCreationAndColumnSelectionFlow(page: Page) {
  // Step 0: Uncheck all columns and randomly select a few
  await uncheckSelectAllColumns(page);

  const allColumns = await getAllColumnNames(page);
  const randomColumns = getRandomColumns(allColumns, 4); // Select 4 random columns

  const selectedColumns: string[] = [];
  for (const col of randomColumns) {
    await checkColumn(page, col);
    selectedColumns.push(col);
  }

  await saveAndClose(page);
  await verifyColumnHeaders(page, selectedColumns);

  // Generate unique view names
  const testViewName = generateViewName();
  const newViewName = generateViewName('UpdatedView');

  // Step 1: Open dropdown and get views before creating new one
  await openViewsDropdown(page);
  const viewsBefore = await getAllViews(page);
  logger.info(`Views before creating new one: ${viewsBefore}`);

  // Step 2: Try creating a view and cancel it
  await clickAddView(page);
  await cancelViewCreation(page, testViewName);
  await verifyViewNotPresent(page, testViewName, viewsBefore);

  // Step 3: Create the view properly
  await clickAddView(page);
  await createView(page, testViewName);

  // Step 4: Verify view is created, selected, and has correct columns
  await verifyViewPresent(page, testViewName, viewsBefore);
  await verifySelectedView(page, testViewName);
  await verifyColumnHeaders(page, selectedColumns);

  // Step 5: Switch to Default view and verify all columns are restored
  await switchToView(page, 'Default');
  await verifyColumnHeaders(page, allColumns);

  // Step 6: Update the view name
  await updateView(page, testViewName, newViewName);

  // Step 7: Delete the updated view
  await deleteView(page, newViewName);
}

