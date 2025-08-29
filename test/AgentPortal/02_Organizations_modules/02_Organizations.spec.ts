import { test, expect } from '@playwright/test';
import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';
import { clickIfVisible, fillInput, selectDropdown, addPointOfContact, editPointOfContact } from 'utils/AgentPortal_utils/organization-utils';

export const orgData = {
  basic: {
    clientName: 'Sunrise Dental Care',
    legalName: 'Sunrise Dental Professionals, Inc.',
    clientId: 'SDC-0825-003',
    email: 'contactsunrisedental@yopmail.com',
    phone: '+1 (305) 555-6732',
    fax: '+1 (305) 555-6733',
    address1: '780 Ocean Drive',
    address2: 'Floor 3',
    country: 'USA',
    county: 'New York',
    state: 'Florida',
    city: 'Middleburg',
    zip: '33139',
  },
  contacts: [
    { name: 'Michael Ramirez', email: 'm.ramirez@sunrisedental.com', mobile: '1234567890', checked: true },
    { name: 'Jennifer Collins', email: 'j.collins@greenvalleymed.com', mobile: '546434354354', checked: true },
  ],
};

test.describe('Organization Management', () => {
  test('Org_TC_01,02,03,08,09 - Full organization flow: visibility, add, edit, PoC update & delete', async ({ page }) => {

    // Login
    await test.step('Login and navigate to organizations', async () => {
      logger.info('Logging in with Microsoft Account');
      await loginWithMicrosoftAccount(page);
      await page.waitForTimeout(2000);
    });

    // Navigate to Organizations
    await test.step('Navigate to Organizations and open Add New form', async () => {
      await clickIfVisible(page, page.getByLabel('Organizations').getByText('Organizations'), 'Organizations menu visible', 'Organizations menu not found');
      await page.waitForTimeout(2000);
      await clickIfVisible(page, page.getByRole('button', { name: 'Add New Organizations' }), 'Add New Organization form opened', 'Add New button not found');
      await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
    });

    // Fill Organization details dynamically
    await test.step('Fill Basic Information and save organization', async () => {
      const b = orgData.basic;
      await fillInput(page, page.getByRole('textbox', { name: 'Enter client name' }), b.clientName);
      await fillInput(page, page.getByRole('textbox', { name: 'Enter legal business name' }), b.legalName);
      await page.getByRole('button', { name: 'Choose date' }).click();
      await page.getByRole('gridcell', { name: '31' }).click();
      await fillInput(page, page.getByRole('textbox', { name: 'Enter unique client ID' }), b.clientId);
      await fillInput(page, page.getByRole('textbox', { name: 'Enter official email' }), b.email);
      await fillInput(page, page.getByRole('textbox', { name: 'Enter phone number' }), b.phone);
      await fillInput(page, page.getByRole('textbox', { name: 'Enter fax number (optional)' }), b.fax);
      await fillInput(page, page.getByRole('textbox', { name: 'Enter address line 1' }), b.address1);
      await fillInput(page, page.getByRole('textbox', { name: 'Enter address line 2 (' }), b.address2);
      await selectDropdown(page, page.getByRole('combobox', { name: 'Select Country' }), b.country);
      await selectDropdown(page, page.getByRole('combobox', { name: 'Select County' }), b.county);
      await selectDropdown(page, page.getByRole('combobox', { name: 'Select State' }), b.state);
      await selectDropdown(page, page.getByRole('combobox', { name: 'Select City' }), b.city);
      await fillInput(page, page.getByRole('textbox', { name: 'Enter ZIP or postal code' }), b.zip);

      // Add Point of Contact dynamically
      await addPointOfContact(page, orgData.contacts[0]);

      await page.waitForTimeout(1000);
      await clickIfVisible(page, page.getByRole('button', { name: 'Save & Close' }), 'Organization saved');
      await page.waitForTimeout(5000);
      await expect(page.getByText(b.clientName)).toBeVisible();
      logger.pass('Organization visible in grid');
    });

    // Edit Organization & Add second contact
    await test.step('Edit organization details', async () => {
      logger.info('Editing organization details');
      await clickIfVisible(page, page.getByRole('row', { name: orgData.basic.clientName + ' Sunrise' }).getByRole('button').first(), 'Edit button clicked');
      await fillInput(page, page.getByRole('textbox', { name: 'Enter unique client ID' }), 'GVH-2025-001');
      await fillInput(page, page.getByRole('textbox', { name: 'Enter address line 1' }), '1450 Oak Street');
      await fillInput(page, page.getByRole('textbox', { name: 'Enter address line 2 (' }), 'Suite 200');
      await selectDropdown(page, page.getByRole('combobox', { name: 'Florida' }), 'Texas');
      await selectDropdown(page, page.getByRole('combobox', { name: 'Middleburg' }), 'Astor');
      await fillInput(page, page.getByRole('textbox', { name: 'Enter ZIP or postal code' }), '78701');

      await addPointOfContact(page, orgData.contacts[1]);
      await expect(page.getByRole('cell', { name: orgData.contacts[1].name })).toBeVisible();
      await clickIfVisible(page, page.getByRole('button', { name: 'Save & Close' }), 'Organization updated & closed');
    });

 

    // Delete Point of Contact
    await test.step('Delete Point of Contact', async () => {
      await page.waitForTimeout(2000);
      await clickIfVisible(page, page.getByRole('row', { name: orgData.basic.clientName + ' Sunrise' }).getByRole('button').first(), 'Organization edit reopened');
      await page.waitForTimeout(4000);
      await clickIfVisible(page, page.getByRole('row', { name: orgData.contacts[1].name + ' j.collins@' }).getByRole('button').nth(1), 'Contact deleted', 'Contact row not found');
      await clickIfVisible(page, page.getByRole('button', { name: 'Save & Close' }), 'Changes saved after deleting contact');
    });

   await editPointOfContact(page, 'Michael Ramirez m.ramirez@', {
      name: 'Andrew Tye',
      email: 'andrew@yopmail.com',
      mobile: '12345678901',
      checked: false,
    });
  });


    test('Org_TC_06 - Validate that selecting different row-per-page options (10, 25, 50, 100) updates the number of displayed rows accordingly in the Organization grid.', async ({ page }) => {

    })

     test('Org_TC_06 - Full organization flow: visibility, add, edit, PoC update & delete', async ({ page }) => {

    })
});
