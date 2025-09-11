import { Page, expect } from '@playwright/test';
import logger from 'utils/logger';

export async function clickIfVisible(page: Page, locator: any, successMsg: string, failureMsg?: string) {
  if (await locator.isVisible()) {
    await locator.click();
    logger.pass(successMsg);
    return true;
  } else {
    logger.warn(failureMsg || `Element not found: ${locator}`);
    return false;
  }
}

export async function fillInput(page: Page, locator: any, value: string) {
  await locator.fill(value);
  logger.pass(`Filled input with value: ${value}`);
}

export async function selectDropdown(page: Page, locator: any, option: string) {
  await locator.click();
  await page.getByRole('option', { name: option }).click();
  logger.pass(`Selected dropdown option: ${option}`);
}

export async function editPointOfContact(
  page: Page,
  oldContactName: string,
  newContact: { name: string; email: string; mobile: string; checked: boolean }
) {
  // Ensure heading is visible
  await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
  await expect(page.getByRole('heading', { name: 'Point of Contact' })).toBeVisible();

  // Open contact row for editing
  const row = page.getByRole('row', { name: oldContactName });
  if (await row.isVisible()) {
    await row.getByRole('button').first().click();
    logger.pass(`Editing contact: ${oldContactName}`);
  } else {
    logger.error(`Contact row not found for: ${oldContactName}`);
    return;
  }

  // Update Name
  const nameInput = page.getByRole('textbox', { name: 'Enter Name' });
  await nameInput.click();
  await nameInput.press('ControlOrMeta+a');
  await nameInput.fill(newContact.name);

  // Update Email
  const emailInput = page.getByRole('textbox', { name: 'Enter Email ID' });
  await emailInput.click();
  await emailInput.press('ControlOrMeta+a');
  await emailInput.fill(newContact.email);

  // Update Mobile
  const mobileInput = page.getByRole('textbox', { name: 'Enter Mobile Phone' });
  await mobileInput.click();
  await mobileInput.press('ControlOrMeta+a');
  await mobileInput.fill(newContact.mobile);

  // Update checkbox
  const checkbox = page.getByRole('checkbox');
  if (newContact.checked) {
    await checkbox.check();
  } else {
    await checkbox.uncheck();
  }

  // Save
  await page.getByRole('button', { name: 'Save' }).click();

  // Validation
  await expect(page.getByRole('cell', { name: newContact.name })).toBeVisible();
  await expect(page.getByRole('cell', { name: newContact.email })).toBeVisible();
  await expect(page.getByRole('cell', { name: newContact.mobile })).toBeVisible();
  await expect(page.getByRole('cell', { name: newContact.checked ? 'Yes' : 'No' })).toBeVisible();

  logger.pass(`Contact updated successfully: ${newContact.name}`);
}


export async function openAddOrganizationForm(page) {
  logger.info("Validating Organizations page elements");

  try {
    await expect(page.getByText("Organizations Add New")).toBeVisible();
    logger.pass("Organizations Add New text is visible");

    const addButton = page.getByRole("button", { name: "Add New Organizations" });

    if (await addButton.isVisible()) {
      logger.pass("Add New Organizations button is visible");
      await addButton.click();
      logger.info("Clicked on Add New Organizations button");
    } else {
      logger.warn("Add New Organizations button not found");
      return;
    }

    await expect(page.getByRole("heading", { name: "Basic Information" })).toBeVisible();
    logger.pass("Basic Information form is displayed");

  } catch (error: any) {
    logger.error(`Error while opening Add Organization form: ${error.message}`);
    throw error;
  }
}

export async function fillOrganizationForm(page: Page, data: any) {
  logger.info("Filling Organization form");

  try {
    if (data.clientName) {
      await page.getByRole("textbox", { name: "Enter client name" }).fill(data.clientName);
      logger.pass(`Client name filled: ${data.clientName}`);
    }

    if (data.legalBusinessName) {
      await page.getByRole("textbox", { name: "Enter legal business name" }).fill(data.legalBusinessName);
      logger.pass(`Legal business name filled: ${data.legalBusinessName}`);
    }

    if (data.uniqueClientId) {
      await page.getByRole("textbox", { name: "Enter unique client ID" }).fill(data.uniqueClientId);
      logger.pass(`Unique Client ID filled: ${data.uniqueClientId}`);
    }

    if (data.email) {
      await page.getByRole("textbox", { name: "Enter official email" }).fill(data.email);
      logger.pass(`Email filled: ${data.email}`);
    }

    if (data.phone) {
      await page.getByRole("textbox", { name: "Enter phone number" }).fill(data.phone);
      logger.pass(`Phone number filled: ${data.phone}`);
    }

    if (data.fax) {
      await page.getByRole("textbox", { name: "Enter fax number (optional)" }).fill(data.fax);
      logger.pass(`Fax filled: ${data.fax}`);
    }

    if (data.addressLine1) {
      await page.getByRole("textbox", { name: "Enter address line 1" }).fill(data.addressLine1);
      logger.pass(`Address Line 1 filled: ${data.addressLine1}`);
    }

    if (data.addressLine2) {
      await page.getByRole("textbox", { name: "Enter address line 2 (" }).fill(data.addressLine2);
      logger.pass(`Address Line 2 filled: ${data.addressLine2}`);
    }

    if (data.country) {
      await page.getByRole("combobox", { name: "Select Country" }).click();
      await page.getByRole("option", { name: data.country }).click();
      logger.pass(`Country selected: ${data.country}`);
    }

    if (data.county) {
      await page.getByRole("combobox", { name: "Select County" }).click();
      await page.getByRole("option", { name: data.county }).click();
      logger.pass(`County selected: ${data.county}`);
    }

    if (data.state) {
      await page.getByRole("combobox", { name: "Select State" }).click();
      await page.getByRole("option", { name: data.state }).click();
      logger.pass(`State selected: ${data.state}`);
    }

    if (data.city) {
      await page.getByRole("combobox", { name: "Select City" }).click();
      await page.getByRole("option", { name: data.city }).click();
      logger.pass(`City selected: ${data.city}`);
    }

    if (data.zip) {
      await page.getByRole("textbox", { name: "Enter ZIP or postal code" }).fill(data.zip);
      logger.pass(`ZIP code filled: ${data.zip}`);
    }

    logger.pass("Organization form filled successfully");
  } catch (error: any) {
    logger.error(`Error while filling Organization form: ${error.message}`);
    throw error;
  }
}


export async function addPointOfContact(page: Page, contactData: any) {
  logger.info("Adding Point of Contact");

  try {
    await page.getByRole("button", { name: "Add Row" }).click();
    logger.pass("Clicked on Add Row button");

    if (contactData.name) {
      await page.getByRole("textbox", { name: "Enter Name" }).fill(contactData.name);
      logger.pass(`Name entered: ${contactData.name}`);
    }

    if (contactData.email) {
      await page.getByRole("textbox", { name: "Enter Email ID" }).fill(contactData.email);
      logger.pass(`Email entered: ${contactData.email}`);
    }

    if (contactData.mobile) {
      await page.getByPlaceholder("Enter Mobile Phone").fill(contactData.mobile);
      logger.pass(`Mobile phone entered: ${contactData.mobile}`);
    }

    if (contactData.checked) {
      await page.getByRole("checkbox").check();
      logger.pass("Checkbox checked");
    }

    await page.getByRole("button", { name: "Save" }).click();
    logger.pass("Point of Contact saved successfully");

  } catch (error: any) {
    logger.error(`Error while adding Point of Contact: ${error.message}`);
    throw error;
  }
}
export async function verifyPointOfContact(page: Page, contactData: any) {
  logger.info("Verifying Point of Contact details");

  try {
    if (contactData.name) {
      await expect(page.getByRole("cell", { name: contactData.name })).toBeVisible();
      logger.pass(`Name visible: ${contactData.name}`);
    }

    if (contactData.email) {
      await expect(page.getByRole("cell", { name: contactData.email })).toBeVisible();
      logger.pass(`Email visible: ${contactData.email}`);
    }

    if (contactData.mobile) {
      await expect(page.getByRole("cell", { name: contactData.mobile })).toBeVisible();
      logger.pass(`Mobile visible: ${contactData.mobile}`);
    }

  } catch (error: any) {
    logger.error(`Error verifying Point of Contact: ${error.message}`);
    throw error;
  }
}
export async function deletePointOfContact(page: Page, rowName: string, buttonIndex = 1) {
  logger.info(`Deleting Point of Contact: ${rowName}`);

  try {
    const deleteBtn = page.getByRole("row", { name: rowName }).getByRole("button").nth(buttonIndex);

    if (await deleteBtn.isVisible()) {
      await deleteBtn.click();
      logger.pass(`Clicked delete button for Point of Contact: ${rowName}`);
    } else {
      logger.warn(`Delete button not visible for row: ${rowName}`);
    }
  } catch (error: any) {
    logger.error(`Error deleting Point of Contact '${rowName}': ${error.message}`);
    throw error;
  }
}

export async function verifyOrganizationDetails(page: Page, data: any) {
  logger.info("Verifying Organization details on the page");
  await page.waitForTimeout(2000);
  try {
    if (data.clientName) {
      await expect(page.getByText(data.clientName)).toBeVisible();
      logger.pass(`Client name visible: ${data.clientName}`);
    }

    if (data.legalBusinessName) {
      await expect(page.getByText(data.legalBusinessName)).toBeVisible();
      logger.pass(`Legal business name visible: ${data.legalBusinessName}`);
    }

    if (data.uniqueClientId) {
      await expect(page.getByText(data.uniqueClientId)).toBeVisible();
      logger.pass(`Unique Client ID visible: ${data.uniqueClientId}`);
    }

  } catch (error: any) {
    logger.error(`Error verifying Organization details: ${error.message}`);
    throw error;
  }
}

export async function editOrganizationForm(page: Page, data: any) {
  logger.info("Editing Organization form");

  try {
    if (data.clientName) {
      await page.getByRole("textbox", { name: "Enter client name" }).fill(data.clientName);
      logger.pass(`Client name updated: ${data.clientName}`);
    }

    if (data.legalBusinessName) {
      await page.getByRole("textbox", { name: "Enter legal business name" }).fill(data.legalBusinessName);
      logger.pass(`Legal business name updated: ${data.legalBusinessName}`);
    }

    if (data.uniqueClientId) {
      await page.getByRole("textbox", { name: "Enter unique client ID" }).fill(data.uniqueClientId);
      logger.pass(`Unique Client ID updated: ${data.uniqueClientId}`);
    }

    if (data.addressLine1) {
      await page.getByRole("textbox", { name: "Enter address line 1" }).fill(data.addressLine1);
      logger.pass(`Address Line 1 updated: ${data.addressLine1}`);
    }

    if (data.addressLine2) {
      await page.getByRole("textbox", { name: "Enter address line 2 (" }).fill(data.addressLine2);
      logger.pass(`Address Line 2 updated: ${data.addressLine2}`);
    }

    if (data.state) {
      await page.getByRole("combobox", { name: data.previousState || "State" }).click();
      await page.getByRole("option", { name: data.state }).click();
      logger.pass(`State selected: ${data.state}`);
    }

    if (data.city) {
      await page.getByRole("combobox", { name: data.previousCity || "City" }).click();
      await page.getByRole("option", { name: data.city }).click();
      logger.pass(`City selected: ${data.city}`);
    }

    if (data.zip) {
      await page.getByRole("textbox", { name: "Enter ZIP or postal code" }).fill(data.zip);
      logger.pass(`ZIP code updated: ${data.zip}`);
    }

  } catch (error: any) {
    logger.error(`Error editing Organization form: ${error.message}`);
    throw error;
  }
}

//Validate rows
export async function validateRowsPerPage(page: Page, options: number[] = [10, 25, 50, 100]) {
  logger.info("Validating rows-per-page options in the Organization grid");

  try {
    for (const option of options) {
      // Open the dropdown
      await page.locator('header div').filter({ hasText: option.toString() }).nth(3).click();
      logger.info(`Clicked on rows-per-page dropdown with value: ${option}`);

      // Select the option
      await page.getByRole('option', { name: option.toString(), exact: true }).click();
      logger.pass(`Selected ${option} rows per page`);

      // Validate number of rows displayed
      const rows = await page.locator('table tbody tr').count();
      if (rows <= option) {
        logger.pass(`Displayed rows (${rows}) match or are less than selected option: ${option}`);
      } else {
        logger.warn(`Displayed rows (${rows}) exceed selected option: ${option}`);
      }
    }

  } catch (error: any) {
    logger.error(`Error validating rows-per-page: ${error.message}`);
    throw error;
  }
}
export async function verifyErrorMessage(page: Page, message: string, occurrence: number = 0) {
  logger.info(`Verifying error message: "${message}"`);

  try {
    const errorLocator = page.locator('div').filter({ hasText: message }).nth(occurrence);

    await expect(errorLocator).toBeVisible();
    logger.pass(`Error message is visible: "${message}"`);
  } catch (error: any) {
    logger.error(`Error verifying message "${message}": ${error.message}`);
    throw error;
  }
}

export async function deleteClientErrorMessage(page, clientName: string) {
  logger.info(`===== DELETE CLIENT START: ${clientName} =====`);

  await page.getByRole('row', { name: clientName }).getByLabel('Delete undefined').click();
  logger.info(`Delete button clicked for client: ${clientName}`);

  await page.getByRole('button', { name: 'Delete' }).click();
  logger.info("Delete confirmation clicked");

  await expect(page.locator('[id="_rht_toaster"]')).toContainText(
    'Cannot delete main client with existing sub-clients. Please delete sub-clients first.'
  );
  logger.info("Validation message displayed: Cannot delete main client with existing sub-clients");

}

export async function deleteSubClient(page: Page, clientName: string): Promise<void> {
  try {
    logger.info(`Attempting to delete client: ${clientName}`);

    // Click the delete button in the row for the given client
    const deleteRowButton = page.getByRole('button', { name: `Delete ${clientName}` });
    await expect(deleteRowButton).toBeVisible({ timeout: 5000 });
    await deleteRowButton.click();
    logger.pass(`Delete button for "${clientName}" clicked`);

    // Confirm the deletion in modal
    const confirmDeleteButton = page.getByRole('button', { name: 'Delete' });
    await expect(confirmDeleteButton).toBeVisible({ timeout: 5000 });
    await confirmDeleteButton.click();
    logger.pass('Confirmed delete action');

    // Verify success toaster
    const toaster = page.locator('[id="_rht_toaster"]');
    await expect(toaster).toContainText('Client deleted successfully', { timeout: 5000 });
    logger.pass(`Client "${clientName}" deleted successfully`);

  } catch (error: any) {
    logger.error(`Error while deleting client "${clientName}": ${error.message}`);
    throw error;
  }
}
// Reusable function to delete a client
export async function deleteClient(page: Page, clientName: string, logger: any) {
  logger.info(`===== DELETE CLIENT START: ${clientName} =====`);

  // Click Delete button for the given client row
  await page.getByRole('row', { name: clientName }).getByRole('button', { name: 'Delete undefined' }).click();
  logger.info(`Delete button clicked for client: ${clientName}`);

  // Handle confirmation popup
  try {
    await expect(page.getByRole('button', { name: 'Delete' })).toBeVisible({ timeout: 5000 });
    logger.info("Delete confirmation popup visible");
    await page.getByRole('button', { name: 'Delete' }).click();
    logger.info("Delete confirmation clicked");
  } catch {
    logger.error("Delete confirmation popup not visible!");
    return;
  }
  await page.waitForTimeout(2000);
  logger.info(`===== DELETE CLIENT END: ${clientName} =====`);
}
export async function deleteClientClickCancel(page: Page, clientName: string, logger: any) {
  logger.info(`===== DELETE CLIENT START: ${clientName} =====`);

  // Locate the client row and click the Delete button
  const clientRow = page.getByRole('row', { name: clientName });
  const deleteButton = clientRow.getByRole('button', { name: /delete/i });

  await deleteButton.click();
  logger.pass(`Clicked 'Delete' button for client: ${clientName}`);

  // Handle confirmation popup
  try {
    const confirmDeleteButton = page.getByRole('button', { name: /^Delete$/ });
    const cancelDeleteButton = page.getByRole('button', { name: /^Cancel$/ });

    await expect(confirmDeleteButton).toBeVisible({ timeout: 5000 });
    logger.info("Delete confirmation popup is visible");

    // Cancel the deletion
    await cancelDeleteButton.click();
    logger.pass("Clicked 'Cancel' on the delete confirmation popup");

  } catch (error) {
    logger.fail("Delete confirmation popup was not visible or failed to handle it");
    return;
  }

  await page.waitForTimeout(2000);
}



export async function verifyDeletedClient(page: Page, clientName: string): Promise<void> {
  try {
    logger.info(`Verifying that deleted client "${clientName}" is no longer in the grid`);
    await page.waitForTimeout(4000);
    // Enter client name in the search textbox
    const searchBox = page.getByRole('textbox', { name: 'Client Name' });
    await expect(searchBox).toBeVisible({ timeout: 5000 });
    await searchBox.fill(clientName);
    logger.pass(`Entered client name "${clientName}" in search box`);

    // Verify "NO RECORDS FOUND" appears
    const noRecordsCell = page.getByRole('cell', { name: 'NO RECORDS FOUND' });
    await expect(noRecordsCell).toBeVisible({ timeout: 5000 });
    logger.pass(`Confirmed deleted client "${clientName}" is no longer present`);

  } catch (error: any) {
    logger.error(`Deleted client "${clientName}" still appears in grid: ${error.message}`);
    throw error;
  }
}

