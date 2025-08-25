import { test, expect } from '@playwright/test';

import { loginWithMicrosoftAccount } from 'utils/AgentPortal_utils/authUtils';
import logger from '../../../utils/logger';

test.describe('Organization Management', () => {

test('Organizations | Manage Point of Contact | Add, Edit, and Delete successfully', async ({ page }) => {

    // 🔐 Login
    await test.step('Login and navigate to organizations', async () => {
      logger.info('🔐 Logging in with Microsoft Account...');
      await loginWithMicrosoftAccount(page);
      await page.waitForTimeout(2000);
    });

    // 📂 Navigate to Organizations
    await test.step('Navigate to Organizations and open Add New form', async () => {
      if (await page.getByLabel('Organizations').getByText('Organizations').isVisible()) {
        logger.info('✅ Organizations menu is visible');
        await page.getByLabel('Organizations').getByText('Organizations').click();
      } else {
        logger.info('❌ Organizations menu not found');
      }

      await page.waitForTimeout(2000);

      if (await page.getByRole('button', { name: 'Add New Organizations' }).isVisible()) {
        logger.info('✅ Add New button is visible');
        await page.getByRole('button', { name: 'Add New Organizations' }).click();
        await expect(page.getByRole('heading', { name: 'Basic Information' })).toBeVisible();
        logger.info('📄 Add New Organization form opened');
      } else {
        logger.info('❌ Add New button not found');
      }
    });

    // 📝 Fill Organization details
    await test.step('Fill Basic Information and save organization', async () => {
      logger.info('✏️ Filling organization details...');
      await page.getByRole('textbox', { name: 'Enter client name' }).fill('Sunrise Dental Care');
      await page.getByRole('textbox', { name: 'Enter legal business name' }).fill('Sunrise Dental Professionals, Inc.');
      await page.getByRole('button', { name: 'Choose date' }).click();
      await page.getByRole('gridcell', { name: '31' }).click();
      await page.getByRole('textbox', { name: 'Enter unique client ID' }).fill('SDC-0825-003');
      await page.getByRole('textbox', { name: 'Enter official email' }).fill('contactsunrisedental@yopmail.com');
      await page.getByRole('textbox', { name: 'Enter phone number' }).fill('+1 (305) 555-6732');
      await page.getByRole('textbox', { name: 'Enter fax number (optional)' }).fill('+1 (305) 555-6733');
      await page.getByRole('textbox', { name: 'Enter address line 1' }).fill('780 Ocean Drive');
      await page.getByRole('textbox', { name: 'Enter address line 2 (' }).fill('Floor 3');
      await page.getByRole('combobox', { name: 'Select Country' }).click();
      await page.getByRole('option', { name: 'USA' }).click();
      await page.getByRole('combobox', { name: 'Select County' }).click();
      await page.getByRole('option', { name: 'New York' }).click();
      await page.getByRole('combobox', { name: 'Select State' }).click();
      await page.getByRole('option', { name: 'Florida' }).click();
      await page.getByRole('combobox', { name: 'Select City' }).click();
      await page.getByRole('option', { name: 'Middleburg' }).click();
      await page.getByRole('textbox', { name: 'Enter ZIP or postal code' }).fill('33139');

      // 👤 Add Point of Contact
      logger.info('👤 Adding Point of Contact...');
      await page.getByRole('button', { name: 'Add Row' }).click();
      await page.getByRole('textbox', { name: 'Enter Name' }).fill('Michael Ramirez');
      await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('m.ramirez@sunrisedental.com');
      await page.getByPlaceholder('Enter Mobile Phone').fill('1234567890');
      await page.getByRole('checkbox').check();

      await page.getByRole('button', { name: 'Save' }).click();
      await page.getByRole('button', { name: 'Save & Close' }).click();
      logger.info('💾 Organization saved');

      await page.waitForTimeout(5000);
      await expect(page.getByText('Sunrise Dental Care')).toBeVisible();
      logger.info('✅ Organization visible in grid');
    });

    // 📝 Edit Organization
    await test.step('Edit organization details', async () => {
      logger.info('✏️ Editing organization details...');
      if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
        await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
        logger.info('✅ Edit button clicked');
      }

      await page.getByRole('textbox', { name: 'Enter unique client ID' }).fill('GVH-2025-001');
      await page.getByRole('textbox', { name: 'Enter address line 1' }).fill('1450 Oak Street');
      await page.getByRole('textbox', { name: 'Enter address line 2 (' }).fill('Suite 200');
      await page.getByRole('combobox', { name: 'Florida' }).click();
      await page.getByRole('option', { name: 'Texas' }).click();
      await page.getByRole('combobox', { name: 'Middleburg' }).click();
      await page.getByRole('option', { name: 'Astor' }).click();
      await page.getByRole('textbox', { name: 'Enter ZIP or postal code' }).fill('78701');

      // 👤 Add new contact
      await page.getByRole('button', { name: 'Add Row' }).click();
      await page.getByRole('textbox', { name: 'Enter Name' }).fill('Jennifer Collins');
      await page.getByRole('textbox', { name: 'Enter Email ID' }).fill('j.collins@greenvalleymed.com');
      await page.getByPlaceholder('Enter Mobile Phone').fill('546434354354');
      await page.getByRole('checkbox').check();

      await page.getByRole('button', { name: 'Save' }).click();
      await expect(page.getByRole('cell', { name: 'Jennifer Collins' })).toBeVisible();
      logger.info('✅ Contact added successfully');

      await page.getByRole('button', { name: 'Save & Close' }).click();
      logger.info('💾 Organization updated & closed');
    });

    // ❌ Delete Point of Contact
    await test.step('Delete Point of Contact', async () => {
      logger.info('🗑️ Deleting Point of Contact...');
        await page.waitForTimeout(2000)
      if (await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().isVisible()) {
        await page.getByRole('row', { name: 'Sunrise Dental Care Sunrise' }).getByRole('button').first().click();
        logger.info('✅ Organization edit reopened');
      }
        await page.waitForTimeout(2000)
      if (await page.getByRole('row', { name: 'Jennifer Collins j.collins@' }).getByRole('button').nth(1).isVisible()) {
        await page.getByRole('row', { name: 'Jennifer Collins j.collins@' }).getByRole('button').nth(1).click();
        logger.info('✅ Contact deleted');
      } else {
        logger.info('❌ Contact row not found');
      }

      await page.getByRole('button', { name: 'Save & Close' }).click();
      logger.info('💾 Changes saved after deleting contact');
    });

    // (Optional) ❌ Delete Organization
    // await test.step('Delete organization', async () => {
    //   logger.info('🗑️ Deleting organization...');
    //   await page.getByRole('row', { name: 'Green Valley Medical Group' }).getByLabel('Delete undefined').click();
    //   await expect(page.getByText('Are you sure you want to')).toBeVisible();
    //   await page.getByRole('button', { name: 'Delete' }).click();
    //   await expect(page.getByText('Client deleted successfully.')).toBeVisible();
    //   logger.info('✅ Organization deleted');
    // });

  });

});


  // const uniqueEmail = generateRandomEmail();
  // test('Add, Edit, Delete new organization and verify entry in table', async ({ page }) => {

  //   await test.step('Login and navigate to organizations', async () => {
  //     await loginWithMicrosoftAccount(page);
  //     await navigateToOrganizations(page);
  //     await openAddOrganizationForm(page);
  //   });

  //   await test.step('Fill basic information and contact person', async () => {
  //     await fillBasicInfo(page, {
  //       clientName: 'Client 1',
  //       businessName: 'Telerik',
  //       // onboardDate: '2025-06-11',
  //       clientId: '12345',
  //       email: uniqueEmail,
  //       phone: '9876543210',
  //       fax: '9876543210',
  //       address: 'No. 44, Lenin Street, Nellithope, Puducherry.',
  //       // city: 'Los Angels',
  //       // state: 'Los Angeles',
  //       // zip: '95010',
  //       // county: 'Los Angeles County',
  //       // country: 'India'
  //     });

  //     await fillContactPerson(page, {
  //       name: 'Jayakumar',
  //       email: 'jj@yopmail.com',
  //       phone: '9876543210',
  //       status: 'Yes'
  //     });
  //   });

  //   await test.step('Save and verify organization', async () => {
  //     await saveAndCloseOrganization(page);
  //     await verifyOrganizationInTable(page, uniqueEmail);
  //   });


  //   await test.step('Edit organization details', async () => {
  //     await clickEditButtonForEmail(page, uniqueEmail);
  //     await fillBasicInfo(page, {
  //       clientName: 'Client 1',
  //       businessName: 'Telerik',
  //       onboardDate: '2025-06-11',
  //       clientId: '12345',                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  
  //       phone: '9876543210',
  //       fax: '9876543210',
  //       address: 'No. 64, Gandhi Street, Manthope, Puducherry.'
  //     });
  //   });

  //   await test.step('Save changes', async () => {
  //     await saveAndCloseOrganization(page);
  //   });

  //   await test.step('Delete organization', async () => {
  //     await deleteClientByEmail(page, uniqueEmail);
  //   });

  // });
