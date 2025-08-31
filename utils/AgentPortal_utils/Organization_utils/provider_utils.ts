import { Page, expect } from "@playwright/test";
import { safeFill, safeClick } from "utils/global_utils";
import logger from "utils/logger";

export async function navigateAndValidate(
    page: Page,
    linkName: string,
    expectedText: string
) {
    try {
        // Click the link
        await page.getByRole("link", { name: linkName }).click();

        // Validate expected text is visible
        await expect(page.getByText(expectedText)).toBeVisible({ timeout: 5000 });

        logger.pass(`Navigation to "${linkName}" successful, found "${expectedText}"`);
    } catch {
        logger.error(`Navigation to "${linkName}" failed, "${expectedText}" not found`);
    }
}

export async function clickAndValidate(
    page: Page,
    buttonName: string,
    expectedHeading: string
) {
    try {
        // Click button
        await page.getByRole("button", { name: buttonName }).click();

        // Validate heading is visible
        await expect(page.getByRole("heading", { name: expectedHeading })).toBeVisible({ timeout: 5000 });

        logger.pass(`Clicked "${buttonName}" and validated heading "${expectedHeading}"`);
    } catch (err) {
        logger.error(`Failed to click "${buttonName}" or heading "${expectedHeading}" not found`);
        throw err;
    }
}
export async function fillProviderInformation(page: Page, data: {
    fullName?: string;
    firstName?: string;
    middleName?: string;
    lastName?: string;
    suffix?: string;
    email?: string;
    nuccGrouping?: string;
    providerType?: string;
    providerQualification?: string;
    medicarePTAN?: string;
    medicaidProvider?: string;
    language?: string;
}) {
    logger.info('Starting to fill Provider Information...');

    try {
        if (data.fullName) {
            const locator = page.getByRole('textbox', { name: 'Full Name' });
            if (await locator.isVisible()) {
                await locator.fill(data.fullName);
                logger.pass(`Full Name filled: ${data.fullName}`);
            } else logger.warn('Full Name textbox not visible');
        }

        if (data.firstName) {
            const locator = page.getByRole('textbox', { name: 'First Name' });
            if (await locator.isVisible()) {
                await locator.fill(data.firstName);
                logger.pass(`First Name filled: ${data.firstName}`);
            } else logger.warn('First Name textbox not visible');
        }

        if (data.middleName) {
            const locator = page.getByRole('textbox', { name: 'Middle Name' });
            if (await locator.isVisible()) {
                await locator.fill(data.middleName);
                logger.pass(`Middle Name filled: ${data.middleName}`);
            } else logger.warn('Middle Name textbox not visible');
        }

        if (data.lastName) {
            const locator = page.getByRole('textbox', { name: 'Last Name' });
            if (await locator.isVisible()) {
                await locator.fill(data.lastName);
                logger.pass(`Last Name filled: ${data.lastName}`);
            } else logger.warn('Last Name textbox not visible');
        }

        if (data.suffix) {
            const locator = page.getByRole('textbox', { name: 'Suffix' });
            if (await locator.isVisible()) {
                await locator.fill(data.suffix);
                logger.pass(`Suffix filled: ${data.suffix}`);
            } else logger.warn('Suffix textbox not visible');
        }

        if (data.email) {
            const locator = page.getByRole('textbox', { name: 'Enter Email' });
            if (await locator.isVisible()) {
                await locator.fill(data.email);
                logger.pass(`Email filled: ${data.email}`);
            } else logger.warn('Email textbox not visible');
        }

        if (data.nuccGrouping) {
            const locator = page.getByRole('textbox', { name: 'NUCC Grouping' });
            if (await locator.isVisible()) {
                await locator.fill(data.nuccGrouping);
                logger.pass(`NUCC Grouping filled: ${data.nuccGrouping}`);
            } else logger.warn('NUCC Grouping textbox not visible');
        }

        if (data.providerType) {
            const locator = page.getByRole('textbox', { name: 'Provider Type' });
            if (await locator.isVisible()) {
                await locator.fill(data.providerType);
                logger.pass(`Provider Type filled: ${data.providerType}`);
            } else logger.warn('Provider Type textbox not visible');
        }

        if (data.providerQualification) {
            const locator = page.getByRole('textbox', { name: 'Provider Qualification' });
            if (await locator.isVisible()) {
                await locator.fill(data.providerQualification);
                logger.pass(`Provider Qualification filled: ${data.providerQualification}`);
            } else logger.warn('Provider Qualification textbox not visible');
        }

        if (data.medicarePTAN) {
            const locator = page.getByRole('textbox', { name: 'Enter Medicare PTAN' });
            if (await locator.isVisible()) {
                await locator.fill(data.medicarePTAN);
                logger.pass(`Medicare PTAN filled: ${data.medicarePTAN}`);
            } else logger.warn('Medicare PTAN textbox not visible');
        }

        if (data.medicaidProvider) {
            const locator = page.getByRole('textbox', { name: 'Enter Medicaid Provider' });
            if (await locator.isVisible()) {
                await locator.fill(data.medicaidProvider);
                logger.pass(`Medicaid Provider filled: ${data.medicaidProvider}`);
            } else logger.warn('Medicaid Provider textbox not visible');
        }

        if (data.language) {
            const combobox = page.getByRole('combobox', { name: 'Select languages spoken' });
            if (await combobox.isVisible()) {
                await combobox.click();
                await page.getByRole('option', { name: data.language }).click();
                logger.pass(`Language selected: ${data.language}`);
            } else logger.warn('Language dropdown not visible');
        }

        logger.info('Provider Information filled successfully.');
    } catch (err) {
        logger.error(`Error while filling Provider Information: ${err}`);
    }
}

export async function addSpecialty(page: Page, specialtyName: string) {
    logger.info('Starting to add Specialty...');

    try {
        const heading = page.getByRole('heading', { name: 'Specialty' });
        if (await heading.isVisible()) {
            logger.pass('Specialty section is visible');
        } else {
            logger.warn('Specialty section not visible');
            return;
        }

        const addButton = page.locator('div').filter({ hasText: /^SpecialtyAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Specialty button');
        } else {
            logger.warn('Add Specialty button not visible');
            return;
        }

        const textbox = page.getByRole('textbox');
        if (await textbox.isVisible()) {
            await textbox.fill(specialtyName);
            logger.pass(`Filled Specialty Name: ${specialtyName}`);
        } else {
            logger.warn('Specialty textbox not visible');
        }

        const checkbox = page.getByRole('checkbox');
        if (await checkbox.isVisible()) {
            await checkbox.check();
            logger.pass('Checked Specialty checkbox');
        } else {
            logger.warn('Specialty checkbox not visible');
        }

        logger.info('Specialty section filled successfully');
    } catch (err) {
        logger.error(`Error while adding Specialty: ${err}`);
    }
}
export async function fillBirthInformation(page: Page, data: {
    birthMonthYear?: string; // e.g., 'August 2025'
    birthYear?: string;       // e.g., '1995'
    birthDay?: string;        // e.g., '12'
    country?: string;
    state?: string;
    city?: string;
    gender?: string;
    identifiesAs?: string;
    citizenship?: string;
    authorizedToWork?: string;
}) {
    logger.info('Starting to fill Birth Information...');

    try {
        const heading = page.getByRole('heading', { name: 'Birth Information' });
        if (await heading.isVisible()) {
            logger.pass('Birth Information section is visible');
        } else {
            logger.warn('Birth Information section not visible');
            return;
        }

        // Date Picker
        const datePicker = page.locator('form div').filter({ hasText: /^Birth InformationDOB/ }).getByLabel('Choose date');
        if (await datePicker.isVisible()) {
            await datePicker.click();
            logger.pass('Clicked Birth Date picker');

            if (data.birthMonthYear) {
                const monthYearOption = page.locator('div').filter({ hasText: new RegExp(`^${data.birthMonthYear}$`) }).nth(1);
                if (await monthYearOption.isVisible()) {
                    await monthYearOption.click();
                    logger.pass(`Selected Month/Year: ${data.birthMonthYear}`);
                } else logger.warn(`Month/Year option ${data.birthMonthYear} not visible`);
            }

            if (data.birthYear) {
                const yearRadio = page.getByRole('radio', { name: data.birthYear });
                if (await yearRadio.isVisible()) {
                    await yearRadio.click();
                    logger.pass(`Selected Year: ${data.birthYear}`);
                } else logger.warn(`Year radio ${data.birthYear} not visible`);
            }

            if (data.birthDay) {
                const dayCell = page.getByRole('gridcell', { name: data.birthDay });
                if (await dayCell.isVisible()) {
                    await dayCell.click();
                    logger.pass(`Selected Day: ${data.birthDay}`);
                } else logger.warn(`Day cell ${data.birthDay} not visible`);
            }
        } else {
            logger.warn('Birth Date picker not visible');
        }

        // Country
        if (data.country) {
            const countryDropdown = page.locator('form div').filter({ hasText: /^Birth InformationDOB/ }).getByLabel('Select Country');
            if (await countryDropdown.isVisible()) {
                await countryDropdown.click();
                await page.getByRole('option', { name: data.country }).click();
                logger.pass(`Selected Country: ${data.country}`);
            } else logger.warn('Country dropdown not visible');
        }

        // State
        if (data.state) {
            const stateDropdown = page.getByText('Select State/Province');
            if (await stateDropdown.isVisible()) {
                await stateDropdown.click();
                await page.getByRole('option', { name: data.state }).click();
                logger.pass(`Selected State: ${data.state}`);
            } else logger.warn('State dropdown not visible');
        }

        // City
        if (data.city) {
            const cityDropdown = page.locator('form div').filter({ hasText: /^Birth InformationDOB/ }).getByLabel('Select City');
            if (await cityDropdown.isVisible()) {
                await cityDropdown.click();
                await page.getByRole('option', { name: data.city }).click();
                logger.pass(`Selected City: ${data.city}`);
            } else logger.warn('City dropdown not visible');
        }

        // Gender
        if (data.gender) {
            const genderDropdown = page.getByRole('combobox', { name: 'Select Gender' });
            if (await genderDropdown.isVisible()) {
                await genderDropdown.click();
                await page.getByRole('option', { name: data.gender, exact: true }).click();
                logger.pass(`Selected Gender: ${data.gender}`);
            } else logger.warn('Gender dropdown not visible');
        }

        // Identifies As
        if (data.identifiesAs) {
            const identifiesAsTextbox = page.getByRole('textbox', { name: 'Enter Identifies as' });
            if (await identifiesAsTextbox.isVisible()) {
                await identifiesAsTextbox.fill(data.identifiesAs);
                logger.pass(`Filled Identifies As: ${data.identifiesAs}`);
            } else logger.warn('Identifies As textbox not visible');
        }

        // Citizenship / Work
        if (data.citizenship) {
            const citizenshipTextbox = page.getByRole('textbox', { name: 'Enter Citizenship / Work' });
            if (await citizenshipTextbox.isVisible()) {
                await citizenshipTextbox.fill(data.citizenship);
                logger.pass(`Filled Citizenship / Work: ${data.citizenship}`);
            } else logger.warn('Citizenship / Work textbox not visible');
        }

        // Authorized to Work
        if (data.authorizedToWork) {
            const workDropdown = page.getByRole('combobox', { name: 'Select Authorized to work in' });
            if (await workDropdown.isVisible()) {
                await workDropdown.click();
                await page.getByRole('option', { name: data.authorizedToWork }).click();
                logger.pass(`Selected Authorized to Work: ${data.authorizedToWork}`);
            } else logger.warn('Authorized to work dropdown not visible');
        }

        logger.info('Birth Information filled successfully');
    } catch (err) {
        logger.error(`Error while filling Birth Information: ${err}`);
    }
}

export async function addTaxonomyDetails(page: Page, data: {
    taxonomyCode?: string;
    taxonomyDescription?: string;
    primaryTaxonomy?: string;
    date?: string;
    taxonomyType?: string;
    associatedNPI?: string;
    stateLicensureMatchRequired?: string;
}) {
    logger.info('Starting to add Taxonomy Details...');

    try {
        const heading = page.getByRole('heading', { name: 'Taxonomy Details' });
        if (await heading.isVisible()) {
            logger.pass('Taxonomy Details section is visible');
        } else {
            logger.warn('Taxonomy Details section not visible');
            return;
        }

        const addButton = page.locator('div').filter({ hasText: /^Taxonomy DetailsAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Taxonomy Details button');
        } else {
            logger.warn('Add Taxonomy Details button not visible');
            return;
        }

        if (data.taxonomyCode) {
            const codeInput = page.getByPlaceholder('Enter Taxonomy Code');
            if (await codeInput.isVisible()) {
                await codeInput.fill(data.taxonomyCode);
                logger.pass(`Filled Taxonomy Code: ${data.taxonomyCode}`);
            } else logger.warn('Taxonomy Code input not visible');
        }

        if (data.taxonomyDescription) {
            const descInput = page.getByPlaceholder('Enter Taxonomy Description');
            if (await descInput.isVisible()) {
                await descInput.fill(data.taxonomyDescription);
                logger.pass(`Filled Taxonomy Description: ${data.taxonomyDescription}`);
            } else logger.warn('Taxonomy Description input not visible');
        }

        if (data.primaryTaxonomy) {
            const primaryInput = page.getByPlaceholder('Enter Primary Taxonomy');
            if (await primaryInput.isVisible()) {
                await primaryInput.fill(data.primaryTaxonomy);
                logger.pass(`Filled Primary Taxonomy: ${data.primaryTaxonomy}`);
            } else logger.warn('Primary Taxonomy input not visible');
        }

        if (data.date) {
            const dateInput = page.getByPlaceholder('Select Date');
            if (await dateInput.isVisible()) {
                await dateInput.fill(data.date);
                logger.pass(`Filled Date: ${data.date}`);
            } else logger.warn('Date input not visible');
        }

        if (data.taxonomyType) {
            const typeInput = page.getByPlaceholder('Enter Taxonomy Type');
            if (await typeInput.isVisible()) {
                await typeInput.fill(data.taxonomyType);
                logger.pass(`Filled Taxonomy Type: ${data.taxonomyType}`);
            } else logger.warn('Taxonomy Type input not visible');
        }

        if (data.associatedNPI) {
            const npiInput = page.getByPlaceholder('Enter Associated NPI');
            if (await npiInput.isVisible()) {
                await npiInput.fill(data.associatedNPI);
                logger.pass(`Filled Associated NPI: ${data.associatedNPI}`);
            } else logger.warn('Associated NPI input not visible');
        }

        if (data.stateLicensureMatchRequired) {
            const stateInput = page.getByPlaceholder('Enter State Licensure Match Required');
            if (await stateInput.isVisible()) {
                await stateInput.fill(data.stateLicensureMatchRequired);
                logger.pass(`Filled State Licensure Match Required: ${data.stateLicensureMatchRequired}`);
            } else logger.warn('State Licensure Match Required input not visible');
        }

        logger.info('Taxonomy Details section filled successfully');
    } catch (err) {
        logger.error(`Error while adding Taxonomy Details: ${err}`);
    }
}

export async function addLocation(page: Page, data: {
    locationName?: string;
    state?: string;
    type?: string;
    isPrimary?: boolean;
}) {
    logger.info('Starting to add Location...');

    try {
        const heading = page.getByRole('heading', { name: 'Location' });
        if (await heading.isVisible()) {
            logger.pass('Location section is visible');
        } else {
            logger.warn('Location section not visible');
            return;
        }

        const addButton = page.locator('div').filter({ hasText: /^LocationAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Location button');
        } else {
            logger.warn('Add Location button not visible');
            return;
        }

        if (data.locationName) {
            const locationInput = page.getByRole('textbox').first();
            if (await locationInput.isVisible()) {
                await locationInput.fill(data.locationName);
                logger.pass(`Filled Location Name: ${data.locationName}`);
            } else logger.warn('Location Name textbox not visible');
        }

        if (data.state) {
            await page.waitForTimeout(2000); // wait for location name to process
            const stateDropdown = page.getByRole('combobox', { name: 'Select State' });
            if (await stateDropdown.isVisible()) {
                await stateDropdown.click();
                await page.getByRole('option', { name: data.state }).click();
                logger.pass(`Selected State: ${data.state}`);
            } else logger.warn('State dropdown not visible');
        }

        if (data.type) {
            const typeInput = page.getByRole('textbox').nth(1);
            if (await typeInput.isVisible()) {
                await typeInput.fill(data.type);
                logger.pass(`Filled Location Type: ${data.type}`);
            } else logger.warn('Location Type textbox not visible');
        }

        if (data.isPrimary) {
            const checkbox = page.getByRole('checkbox');
            if (await checkbox.isVisible()) {
                await checkbox.check();
                logger.pass('Checked Primary Location');
            } else logger.warn('Primary Location checkbox not visible');
        }

        logger.info('Location added successfully');
    } catch (err) {
        logger.error(`Error while adding Location: ${err}`);
    }
}
export async function fillAddressAndContact(page: Page, data: {
    street1?: string;
    street2?: string;
    country?: string;
    county?: string;
    state?: string;
    city?: string;
    zipCode?: string;
    email?: string;
    phone?: string;
}) {
    logger.info('Starting to fill Address and Contact Information...');

    try {
        if (data.street1) {
            const street1Input = page.getByRole('textbox', { name: 'Street 1' });
            if (await street1Input.isVisible()) {
                await street1Input.fill(data.street1);
                logger.pass(`Filled Street 1: ${data.street1}`);
            } else logger.warn('Street 1 textbox not visible');
        }

        if (data.street2) {
            const street2Input = page.getByRole('textbox', { name: 'Street 2' });
            if (await street2Input.isVisible()) {
                await street2Input.fill(data.street2);
                logger.pass(`Filled Street 2: ${data.street2}`);
            } else logger.warn('Street 2 textbox not visible');
        }

        if (data.country) {
            const countryDropdown = page.getByRole('combobox', { name: 'Select Country' });
            if (await countryDropdown.isVisible()) {
                await countryDropdown.click();
                await page.getByRole('option', { name: data.country }).click();
                logger.pass(`Selected Country: ${data.country}`);
            } else logger.warn('Country dropdown not visible');
        }

        if (data.county) {
            const countyDropdown = page.getByRole('combobox', { name: 'Select County' });
            if (await countyDropdown.isVisible()) {
                await countyDropdown.click();
                await page.getByRole('option', { name: data.county }).click();
                logger.pass(`Selected County: ${data.county}`);
            } else logger.warn('County dropdown not visible');
        }

        if (data.state) {
            const stateDropdown = page.getByRole('combobox', { name: 'Select State' });
            if (await stateDropdown.isVisible()) {
                await stateDropdown.click();
                await page.getByRole('option', { name: data.state }).click();
                logger.pass(`Selected State: ${data.state}`);
            } else logger.warn('State dropdown not visible');
        }

        if (data.city) {
            const cityDropdown = page.getByRole('combobox', { name: 'Select City' });
            if (await cityDropdown.isVisible()) {
                await cityDropdown.click();
                await page.getByRole('option', { name: data.city }).click();
                logger.pass(`Selected City: ${data.city}`);
            } else logger.warn('City dropdown not visible');
        }

        if (data.zipCode) {
            const zipInput = page.getByRole('textbox', { name: 'Zip Code' });
            if (await zipInput.isVisible()) {
                await zipInput.fill(data.zipCode);
                logger.pass(`Filled Zip Code: ${data.zipCode}`);
            } else logger.warn('Zip Code textbox not visible');
        }

        if (data.email) {
            const emailInput = page.getByRole('textbox', { name: 'Email', exact: true });
            if (await emailInput.isVisible()) {
                await emailInput.fill(data.email);
                logger.pass(`Filled Email: ${data.email}`);
            } else logger.warn('Email textbox not visible');
        }

        if (data.phone) {
            const phoneInput = page.getByRole('textbox', { name: 'Phone' });
            if (await phoneInput.isVisible()) {
                await phoneInput.fill(data.phone);
                logger.pass(`Filled Phone: ${data.phone}`);
            } else logger.warn('Phone textbox not visible');
        }

        logger.info('Address and Contact Information filled successfully');
    } catch (err) {
        logger.error(`Error while filling Address and Contact Information: ${err}`);
    }
}
export async function fillNpiAndCaqh(page: Page, data: {
    npiNumber?: string;
    caqhProviderId?: string;
    username?: string;
    password?: string;
    enabled?: string;
}) {
    logger.info('Starting to fill NPI and CAQH Information...');

    try {
        // NPI Section
        const npiHeading = page.getByRole('heading', { name: 'NPI' });
        if (await npiHeading.isVisible()) {
            logger.pass('NPI section is visible');
            if (data.npiNumber) {
                const npiInput = page.getByRole('textbox', { name: 'NPI Number' });
                if (await npiInput.isVisible()) {
                    await npiInput.fill(data.npiNumber);
                    logger.pass(`Filled NPI Number: ${data.npiNumber}`);
                } else logger.warn('NPI Number textbox not visible');
            }
        } else {
            logger.warn('NPI section not visible');
        }

        // CAQH Section
        const caqhHeading = page.getByRole('heading', { name: 'CAQH' });
        if (await caqhHeading.isVisible()) {
            logger.pass('CAQH section is visible');

            if (data.caqhProviderId) {
                const providerIdInput = page.getByRole('textbox', { name: 'CAQH Provider ID' });
                if (await providerIdInput.isVisible()) {
                    await providerIdInput.fill(data.caqhProviderId);
                    logger.pass(`Filled CAQH Provider ID: ${data.caqhProviderId}`);
                } else logger.warn('CAQH Provider ID textbox not visible');
            }

            if (data.username) {
                const usernameInput = page.getByRole('textbox', { name: 'Username' });
                if (await usernameInput.isVisible()) {
                    await usernameInput.fill(data.username);
                    logger.pass(`Filled Username: ${data.username}`);
                } else logger.warn('Username textbox not visible');
            }

            if (data.password) {
                const passwordInput = page.getByRole('textbox', { name: 'Password' });
                if (await passwordInput.isVisible()) {
                    await passwordInput.fill(data.password);
                    logger.pass(`Filled Password`);
                } else logger.warn('Password textbox not visible');
            }

            if (data.enabled) {
                const enabledDropdown = page.getByRole('combobox', { name: 'Select Enabled' });
                if (await enabledDropdown.isVisible()) {
                    await enabledDropdown.click();
                    await page.getByRole('option', { name: data.enabled }).click();
                    logger.pass(`Selected Enabled: ${data.enabled}`);
                } else logger.warn('Enabled dropdown not visible');
            }

        } else {
            logger.warn('CAQH section not visible');
        }

        logger.info('NPI and CAQH Information filled successfully');
    } catch (err) {
        logger.error(`Error while filling NPI and CAQH Information: ${err}`);
    }
}
export async function uploadDocuments(page: Page, data: {
    documentType?: string;
    documentName?: string;
    state?: string;
    expiryDate?: string;
    filePath?: string;
}) {
    logger.info('Starting to upload Documents...');

    try {
        const addButton = page.locator('div').filter({ hasText: /^Documents to UploadAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Document button');
        } else {
            logger.warn('Add Document button not visible');
            return;
        }

        const heading = page.getByRole('heading', { name: 'Documents to Upload' });
        if (await heading.isVisible()) {
            logger.pass('Documents to Upload section is visible');
        } else {
            logger.warn('Documents to Upload section not visible');
        }

        if (data.documentType) {
            const typeInput = page.getByRole('textbox').first();
            if (await typeInput.isVisible()) {
                await typeInput.click();
                await typeInput.fill(data.documentType);
                logger.pass(`Filled Document Type: ${data.documentType}`);
            } else logger.warn('Document Type textbox not visible');
        }

        if (data.documentName) {
            const nameInput = page.getByRole('textbox').nth(1);
            if (await nameInput.isVisible()) {
                await nameInput.click();
                await nameInput.fill(data.documentName);
                logger.pass(`Filled Document Name: ${data.documentName}`);
            } else logger.warn('Document Name textbox not visible');
        }

        if (data.state) {
            const stateDropdown = page.getByRole('combobox', { name: 'Select State' });
            if (await stateDropdown.isVisible()) {
                await stateDropdown.click();
                await page.getByRole('option', { name: data.state }).click();
                logger.pass(`Selected State: ${data.state}`);
            } else logger.warn('State dropdown not visible');
        }

        if (data.expiryDate) {
            const dateInput = page.locator('input[type="date"]');
            if (await dateInput.isVisible()) {
                await dateInput.fill(data.expiryDate);
                logger.pass(`Filled Expiry Date: ${data.expiryDate}`);
            } else logger.warn('Expiry Date input not visible');
        }

        if (data.filePath) {
            const fileInput = page.locator('div:nth-child(6) > .flex.items-center.justify-center');
            if (await fileInput.isVisible()) {
                await fileInput.setInputFiles(data.filePath);
                await page.waitForTimeout(4000); // Wait for upload to complete
                logger.pass(`Uploaded file: ${data.filePath}`);
            } else logger.warn('File input not visible');
        }

        logger.info('Documents uploaded successfully');
    } catch (err) {
        logger.error(`Error while uploading Documents: ${err}`);
    }
}

export async function addEducation(page: Page, data: {
    degree?: string;
    startDate?: string;
    endDate?: string;
}) {
    logger.info('Starting to add Education information...');

    try {
        const heading = page.getByRole('heading', { name: 'Education' });
        if (await heading.isVisible()) {
            logger.pass('Education section is visible');
        } else {
            logger.warn('Education section not visible');
            return;
        }

        const addButton = page.locator('div').filter({ hasText: /^EducationAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Education button');
        } else {
            logger.warn('Add Education button not visible');
            return;
        }

        if (data.degree) {
            const degreeInput = page.getByRole('textbox').first();
            if (await degreeInput.isVisible()) {
                await degreeInput.fill(data.degree);
                logger.pass(`Filled Degree: ${data.degree}`);
            } else logger.warn('Degree textbox not visible');
        }

        if (data.startDate) {
            const startInput = page.getByRole('textbox').nth(1);
            if (await startInput.isVisible()) {
                await startInput.fill(data.startDate);
                logger.pass(`Filled Start Date: ${data.startDate}`);
            } else logger.warn('Start Date textbox not visible');
        }

        if (data.endDate) {
            const endInput = page.getByRole('textbox').nth(2);
            if (await endInput.isVisible()) {
                await endInput.fill(data.endDate);
                logger.pass(`Filled End Date: ${data.endDate}`);
            } else logger.warn('End Date textbox not visible');
        }

        logger.info('Education information filled successfully');
    } catch (err) {
        logger.error(`Error while adding Education information: ${err}`);
    }
}

export async function addResidency(page: Page, data: {
    programName?: string;
    startDate?: string;
    endDate?: string;
}) {
    logger.info('Starting to add Residency information...');

    try {
        const heading = page.getByRole('heading', { name: 'Residency' });
        if (await heading.isVisible()) {
            logger.pass('Residency section is visible');
        } else {
            logger.warn('Residency section not visible');
            return;
        }

        const addButton = page.locator('div').filter({ hasText: /^ResidencyAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Residency button');
        } else {
            logger.warn('Add Residency button not visible');
            return;
        }

        if (data.programName) {
            const programInput = page.getByRole('textbox').first();
            if (await programInput.isVisible()) {
                await programInput.fill(data.programName);
                logger.pass(`Filled Residency Program Name: ${data.programName}`);
            } else logger.warn('Residency Program Name textbox not visible');
        }

        if (data.startDate) {
            const startInput = page.getByRole('textbox').nth(1);
            if (await startInput.isVisible()) {
                await startInput.fill(data.startDate);
                logger.pass(`Filled Start Date: ${data.startDate}`);
            } else logger.warn('Residency Start Date textbox not visible');
        }

        if (data.endDate) {
            const endInput = page.getByRole('textbox').nth(2);
            if (await endInput.isVisible()) {
                await endInput.fill(data.endDate);
                logger.pass(`Filled End Date: ${data.endDate}`);
            } else logger.warn('Residency End Date textbox not visible');
        }

        logger.info('Residency information filled successfully');
    } catch (err) {
        logger.error(`Error while adding Residency information: ${err}`);
    }
}
export async function addAffiliation(page: Page, data: {
    hospitalName?: string;
    hospitalAddress?: string;
    state?: string;
    city?: string;
    zipCode?: string;
    phone?: string;
    fax?: string;
    affiliationType?: string;
    startDate?: string;
    endDate?: string;
    currentStatus?: string;
    department?: string;
}) {
    logger.info('Starting to add Affiliation information...');

    try {
        const heading = page.getByRole('heading', { name: 'Affiliation' });
        if (await heading.isVisible()) {
            logger.pass('Affiliation section is visible');
        } else {
            logger.warn('Affiliation section not visible');
            return;
        }

        const addButton = page.locator('div').filter({ hasText: /^AffiliationAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Affiliation button');
        } else {
            logger.warn('Add Affiliation button not visible');
            return;
        }

        if (data.hospitalName) {
            const hospitalInput = page.getByPlaceholder('Enter Hospital Name');
            if (await hospitalInput.isVisible()) {
                await hospitalInput.fill(data.hospitalName);
                logger.pass(`Filled Hospital Name: ${data.hospitalName}`);
            } else logger.warn('Hospital Name input not visible');
        }

        if (data.hospitalAddress) {
            const addressInput = page.getByPlaceholder('Enter Hospital Address');
            if (await addressInput.isVisible()) {
                await addressInput.fill(data.hospitalAddress);
                logger.pass(`Filled Hospital Address: ${data.hospitalAddress}`);
            } else logger.warn('Hospital Address input not visible');
        }

        if (data.state) {
            const stateDropdown = page.getByRole('combobox', { name: 'Select State' });
            if (await stateDropdown.isVisible()) {
                await stateDropdown.click();
                await page.getByRole('option', { name: data.state }).click();
                logger.pass(`Selected State: ${data.state}`);
            } else logger.warn('State dropdown not visible');
        }

        if (data.city) {
            try {
                // ✅ Wait for City dropdown to be visible
                const cityDropdown = page.getByRole('combobox', { name: 'Select City' });
                await cityDropdown.waitFor({ state: 'visible', timeout: 5000 });
                await cityDropdown.click();

                // ✅ Wait for the city option to appear
                const cityOption = page.getByRole('option', { name: data.city, exact: true });
                await cityOption.waitFor({ state: 'visible', timeout: 5000 });
                await cityOption.click();

                logger.pass(`Selected City: ${data.city}`);
            } catch (err) {
                logger.error(`Failed to select City "${data.city}": ${err}`);
            }
        }

        if (data.zipCode) {
            const zipInput = page.getByPlaceholder('Enter Zip Code');
            if (await zipInput.isVisible()) {
                await zipInput.fill(data.zipCode);
                logger.pass(`Filled Zip Code: ${data.zipCode}`);
            } else logger.warn('Zip Code input not visible');
        }

        if (data.phone) {
            const phoneInput = page.getByPlaceholder('Enter Hospital Phone Number');
            if (await phoneInput.isVisible()) {
                await phoneInput.fill(data.phone);
                logger.pass(`Filled Hospital Phone: ${data.phone}`);
            } else logger.warn('Hospital Phone input not visible');
        }

        if (data.fax) {
            const faxInput = page.getByPlaceholder('Enter Hospital Fax Number');
            if (await faxInput.isVisible()) {
                await faxInput.fill(data.fax);
                logger.pass(`Filled Hospital Fax: ${data.fax}`);
            } else logger.warn('Hospital Fax input not visible');
        }

        if (data.affiliationType) {
            const typeInput = page.getByPlaceholder('Enter Affiliation Type');
            if (await typeInput.isVisible()) {
                await typeInput.fill(data.affiliationType);
                logger.pass(`Filled Affiliation Type: ${data.affiliationType}`);
            } else logger.warn('Affiliation Type input not visible');
        }

        if (data.startDate) {
            const startInput = page.locator('input[type="date"]').first();
            if (await startInput.isVisible()) {
                await startInput.fill(data.startDate);
                logger.pass(`Filled Start Date: ${data.startDate}`);
            } else logger.warn('Start Date input not visible');
        }

        if (data.endDate) {
            const endInput = page.locator('input[type="date"]').nth(1);
            if (await endInput.isVisible()) {
                await endInput.fill(data.endDate);
                logger.pass(`Filled End Date: ${data.endDate}`);
            } else logger.warn('End Date input not visible');
        }

        if (data.currentStatus) {
            const statusDropdown = page.getByRole('combobox', { name: 'Select Current Status' });
            if (await statusDropdown.isVisible()) {
                await statusDropdown.click();
                await page.getByRole('option', { name: data.currentStatus, exact: true }).click();
                logger.pass(`Selected Current Status: ${data.currentStatus}`);
            } else logger.warn('Current Status dropdown not visible');
        }

        if (data.department) {
            const deptInput = page.getByPlaceholder('Enter Department / Unit Name');
            if (await deptInput.isVisible()) {
                await deptInput.fill(data.department);
                logger.pass(`Filled Department / Unit Name: ${data.department}`);
            } else logger.warn('Department / Unit Name input not visible');
        }

        logger.info('Affiliation information filled successfully');
    } catch (err) {
        logger.error(`Error while adding Affiliation information: ${err}`);
    }
}

export async function fillLegalAndChecklist(page: Page, data: {
    federalQuestion?: boolean;
    medicalRevocationQuestion?: boolean;
    accreditationQuestion?: boolean;
}) {
    logger.info('Starting to fill Legal & Checklist section...');

    try {
        if (data.federalQuestion) {
            const checkbox1 = page.getByRole('checkbox', { name: 'Have you had any federal or' });
            if (await checkbox1.isVisible()) {
                await checkbox1.check();
                logger.pass('Checked federal question');
            } else logger.warn('Federal question checkbox not visible');
        }

        if (data.medicalRevocationQuestion) {
            const checkbox2 = page.getByRole('checkbox', { name: 'Any current or past revocation, suspension, or voluntary surrender of a medical' });
            if (await checkbox2.isVisible()) {
                await checkbox2.check();
                logger.pass('Checked medical revocation question');
            } else logger.warn('Medical revocation checkbox not visible');
        }

        if (data.accreditationQuestion) {
            const checkbox3 = page.getByRole('checkbox', { name: 'Any current or past revocation or suspension of accreditation.' });
            if (await checkbox3.isVisible()) {
                await checkbox3.check();
                logger.pass('Checked accreditation question');
            } else logger.warn('Accreditation checkbox not visible');
        }

        logger.info('Legal & Checklist section filled successfully');
    } catch (err) {
        logger.error(`Error while filling Legal & Checklist section: ${err}`);
    }
}
export async function addOtherLegalAndLicense(page: Page, data: {
    licenseType?: string;
    state?: string;
    expiryDate?: string;
}) {
    logger.info('Starting to add Other Legal and License information...');

    try {
        const heading = page.getByRole('heading', { name: 'Other Legal and License' });
        if (await heading.isVisible()) {
            logger.pass('Other Legal and License section is visible');
        } else {
            logger.warn('Other Legal and License section not visible');
            return;
        }

        const addButton = page.locator('div').filter({ hasText: /^Other Legal and License InformationAdd Row$/ }).getByRole('button');
        if (await addButton.isVisible()) {
            await addButton.click();
            logger.pass('Clicked Add Other Legal and License button');
        } else {
            logger.warn('Add Other Legal and License button not visible');
            return;
        }

        if (data.licenseType) {
            const licenseInput = page.getByRole('textbox').first();
            if (await licenseInput.isVisible()) {
                await licenseInput.fill(data.licenseType);
                logger.pass(`Filled License Type: ${data.licenseType}`);
            } else logger.warn('License Type textbox not visible');
        }

        if (data.state) {
            const stateDropdown = page.getByRole('combobox', { name: 'Select State' });
            if (await stateDropdown.isVisible()) {
                await stateDropdown.click();
                await page.getByRole('option', { name: data.state }).click();
                logger.pass(`Selected State: ${data.state}`);
            } else logger.warn('State dropdown not visible');
        }

        if (data.expiryDate) {
            const dateInput = page.locator('input[type="date"]');
            if (await dateInput.isVisible()) {
                await dateInput.fill(data.expiryDate);
                logger.pass(`Filled Expiry Date: ${data.expiryDate}`);
            } else logger.warn('Expiry Date input not visible');
        }

        logger.info('Other Legal and License information filled successfully');
    } catch (err) {
        logger.error(`Error while adding Other Legal and License information: ${err}`);
    }
}

export async function fillLegalHistory(page: Page, data: {
    lawsuitNamed?: string; // 'Yes' or 'No'
    lawsuitDate?: string;  // e.g., '1'
    lawsuitOutcome?: string;
    otherLegalIssue?: string; // 'Yes' or 'No'
    otherLegalDescription?: string;
}) {
    logger.info('Starting to fill Legal History section...');

    try {
        // Lawsuit Disclosure
        if (data.lawsuitNamed) {
            const lawsuitDropdown = page.locator('form div').filter({ hasText: 'Legal History - Lawsuit DisclosureHave you ever been named in a LawsuitSelect' }).getByLabel('Select Select');
            if (await lawsuitDropdown.isVisible()) {
                await lawsuitDropdown.click();
                await page.getByRole('option', { name: data.lawsuitNamed }).click();
                logger.pass(`Selected Lawsuit Named: ${data.lawsuitNamed}`);
            } else logger.warn('Lawsuit Named dropdown not visible');
        }

        if (data.lawsuitDate) {
            const datePicker = page.locator('form div').filter({ hasText: 'Legal History - Lawsuit DisclosureHave you ever been named in a' }).getByLabel('Choose date');
            if (await datePicker.isVisible()) {
                await datePicker.click();
                await page.getByRole('gridcell', { name: data.lawsuitDate, exact: true }).click();
                logger.pass(`Selected Lawsuit Date: ${data.lawsuitDate}`);
            } else logger.warn('Lawsuit Date picker not visible');
        }

        if (data.lawsuitOutcome) {
            const outcomeInput = page.getByRole('textbox', { name: 'Enter Outcome' });
            if (await outcomeInput.isVisible()) {
                await outcomeInput.fill(data.lawsuitOutcome);
                logger.pass(`Filled Lawsuit Outcome: ${data.lawsuitOutcome}`);
            } else logger.warn('Lawsuit Outcome textbox not visible');
        }

        // Other Legal Issues
        if (data.otherLegalIssue) {
            const otherDropdown = page.locator('form div').filter({ hasText: 'Other Legal IssuesIs there' }).getByLabel('Select Select');
            if (await otherDropdown.isVisible()) {
                await otherDropdown.click();
                await page.getByRole('option', { name: data.otherLegalIssue }).click();
                logger.pass(`Selected Other Legal Issue: ${data.otherLegalIssue}`);
            } else logger.warn('Other Legal Issues dropdown not visible');
        }

        if (data.otherLegalDescription) {
            const descInput = page.getByRole('textbox', { name: 'Enter Describe' });
            if (await descInput.isVisible()) {
                await descInput.fill(data.otherLegalDescription);
                logger.pass(`Filled Other Legal Description: ${data.otherLegalDescription}`);
            } else logger.warn('Other Legal Description textbox not visible');
        }

        logger.info('Legal History section filled successfully');
    } catch (err) {
        logger.error(`Error while filling Legal History section: ${err}`);
    }
}
export async function fillChecklist(page: Page, data: {
    caqhCredentials?: boolean;
    startDocuments?: boolean;
    resumeDocuments?: boolean;
    licenseDocuments?: boolean;
}) {
    logger.info('Starting to fill Checklist section...');

    try {
        const heading = page.getByRole('heading', { name: 'Checklist' });
        if (await heading.isVisible()) {
            logger.pass('Checklist section is visible');
        } else {
            logger.warn('Checklist section not visible');
            return;
        }

        if (data.caqhCredentials) {
            const checkbox = page.getByRole('checkbox', { name: 'CAQH login credentials of' });
            if (await checkbox.isVisible()) {
                await checkbox.check();
                logger.pass('Checked CAQH login credentials checkbox');
            } else logger.warn('CAQH login credentials checkbox not visible');
        }

        if (data.startDocuments) {
            const checkbox = page.getByRole('checkbox', { name: 'Individual Providers start' });
            if (await checkbox.isVisible()) {
                await checkbox.check();
                logger.pass('Checked Individual Providers start documents checkbox');
            } else logger.warn('Individual Providers start documents checkbox not visible');
        }

        if (data.resumeDocuments) {
            const checkbox = page.getByRole('checkbox', { name: 'Individual Providers resume' });
            if (await checkbox.isVisible()) {
                await checkbox.check();
                logger.pass('Checked Individual Providers resume documents checkbox');
            } else logger.warn('Individual Providers resume documents checkbox not visible');
        }

        if (data.licenseDocuments) {
            const checkbox = page.getByRole('checkbox', { name: 'Individual Providers license' });
            if (await checkbox.isVisible()) {
                await checkbox.check();
                logger.pass('Checked Individual Providers license documents checkbox');
            } else logger.warn('Individual Providers license documents checkbox not visible');
        }

        logger.info('Checklist section filled successfully');
    } catch (err) {
        logger.error(`Error while filling Checklist section: ${err}`);
    }
}

export async function clickProviderEditButton(page: Page, rowName: string) {
    logger.info(`Attempting to click edit button for row: ${rowName}`);
    await page.waitForTimeout(4000);

    try {
        const editButton = page.getByRole('cell', { name: `Delete ${rowName}` }).getByRole('button').first();
        if (await editButton.isVisible()) {
            await editButton.click();
            logger.pass(`Clicked edit button for row: ${rowName}`);
        } else {
            logger.warn(`Edit button for row "${rowName}" not visible`);
        }
    } catch (err) {
        logger.error(`Error while clicking edit button for row "${rowName}": ${err}`);
    }
    await page.waitForTimeout(4000); // wait for modal to open
}

export async function deleteRowByName(page: Page, rowName: string, buttonIndex: number = 1) {
    logger.info(`Attempting to delete row: ${rowName}`);

    try {
        const rowButton = page.getByRole('row', { name: rowName }).getByRole('button').nth(buttonIndex);
        if (await rowButton.isVisible()) {
            await rowButton.click();
            logger.pass(`Clicked delete button for row: ${rowName}`);
        } else {
            logger.warn(`Delete button for row "${rowName}" not visible`);
        }
    } catch (err) {
        logger.error(`Error while trying to delete row "${rowName}": ${err}`);
    }
}

export async function deleteWithCancelFlow(page: Page, rowName: string) {
    logger.info(`Starting delete-cancel flow for row: ${rowName}`);

    try {
        // ✅ Find row first, then delete button inside
        const row = page.getByRole('row', { name: rowName });
        await row.waitFor({ state: 'visible', timeout: 5000 });

        const deleteButton = row.getByRole('button', { name: 'Delete' });
        await deleteButton.waitFor({ state: 'visible', timeout: 5000 });
        await deleteButton.click();
        logger.pass(`Clicked delete button for row: ${rowName}`);

        // ✅ Handle Cancel button
        const cancelButton = page.getByRole('button', { name: 'Cancel' });
        await cancelButton.waitFor({ state: 'visible', timeout: 5000 });
        await cancelButton.click();
        logger.pass('Clicked Cancel button on delete confirmation');

        // ✅ Ensure row still exists
        await row.waitFor({ state: 'visible', timeout: 5000 });
        logger.pass(`Row "${rowName}" still visible after cancelling delete`);

    } catch (err) {
        logger.error(`Error during delete-cancel flow for row "${rowName}": ${err}`);
    }
}

export async function deleteWithConfirmFlow(page: Page, rowName: string) {
    logger.info(`Starting delete-confirm flow for row: ${rowName}`);

    try {
        // Click the initial delete button
        const initialDeleteButton = page.getByRole('button', { name: `Delete ${rowName}` });
        if (await initialDeleteButton.isVisible()) {
            await initialDeleteButton.click();
            logger.pass(`Clicked initial delete button for row: ${rowName}`);
        } else {
            logger.warn(`Initial delete button for row "${rowName}" not visible`);
            return;
        }

        // Verify and click the confirmation Delete button
        const confirmDeleteButton = page.getByRole('button', { name: 'Delete' });
        if (await confirmDeleteButton.isVisible()) {
            await confirmDeleteButton.click();
            logger.pass(`Clicked confirm delete button for row: ${rowName}`);
        } else {
            logger.warn('Confirm Delete button not visible');
        }

        // Optionally, you can verify the row is removed here
        const rowLocator = page.getByText(rowName);
        if (!(await rowLocator.isVisible())) {
            logger.pass(`Row "${rowName}" successfully deleted`);
        } else {
            logger.warn(`Row "${rowName}" still visible after deletion`);
        }

    } catch (err) {
        logger.error(`Error during delete-confirm flow for row "${rowName}": ${err}`);
    }
}



























