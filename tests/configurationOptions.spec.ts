import { expect, test } from '@playwright/test';
import path from 'path';
import { ConfigureModal } from '../pages/ConfigureModal';

const APP_URL =
  'https://nuvo-staging:q7%21XiQz%26dRt9h%21hR@demo-staging.ingestro.com/';

test.describe('Configuration Modal – Checkbox behaviors', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(APP_URL, { waitUntil: 'domcontentloaded' });
    

    // Wait for initial loaders to finish
    await expect(
      page.locator('.nuvo-spinner__inner')
    ).toHaveCount(0, { timeout: 30000 });

  });






//   test('Modal checkbox hides Upload text and shows Import data buttons', async ({
//     page,
//   }) => {
//     const configModal = new ConfigureModal(page);

//     /* -------------------- Assert Initial State -------------------- */

//     const uploadTexts = page.getByText('Upload', { exact: true });
//     await expect(uploadTexts.first()).toBeVisible({ timeout: 20000 });

//     /* -------------------- Open Configure Modal -------------------- */

//     const configureButton = page.getByRole('button', { name: 'Configure' });
//     await expect(configureButton).toBeEnabled({ timeout: 30000 });
//     await configureButton.click();

//     await configModal.expectVisible();

//     /* -------------------- Enable Modal Checkbox -------------------- */

//     await configModal.setCheckboxByLabel('Modal', true);

//     /* -------------------- Apply Configuration -------------------- */

//     await configModal.apply();
//     await configModal.expectHidden();

//     /* -------------------- Assert Updated Main Page -------------------- */

//     // Upload text should be gone
//     await expect(uploadTexts).toHaveCount(0);

//     // Two "Import data" buttons should be visible
//     const importDataButtons = page.getByRole('button', {
//       name: 'Import data',
//     });

//     await expect(importDataButtons).toHaveCount(2);
//     await expect(importDataButtons.first()).toBeVisible();
//     await expect(importDataButtons.nth(1)).toBeVisible();
//   });






//   test('Modal + Embed Upload Area shows Download Template twice', async ({
//     page,
//   }) => {
//     const configModal = new ConfigureModal(page);

//     /* -------------------- Open Configure Modal -------------------- */

//     const configureButton = page.getByRole('button', { name: 'Configure' });
//     await expect(configureButton).toBeEnabled({ timeout: 30000 });
//     await configureButton.click();

//     await configModal.expectVisible();

//     /* -------------------- Enable Checkboxes -------------------- */

//     await configModal.setCheckboxByLabel('Modal', true);
//     await configModal.setCheckboxByLabel('Embed Upload Area', true);

//     /* -------------------- Apply Configuration -------------------- */

//     await configModal.apply();
//     await configModal.expectHidden();

//     /* -------------------- Assert Updated Main Page -------------------- */

//     const downloadTemplateText = page.getByText('Download Template', {
//       exact: true,
//     });

//     await expect(downloadTemplateText).toHaveCount(2);

//     await expect(downloadTemplateText.first()).toBeVisible();
//     await expect(downloadTemplateText.nth(1)).toBeVisible();
//   });






//   test('Disable Excel Templates hides Excel template (.xlsx) button', async ({
//   page,
// }) => {
//   const configModal = new ConfigureModal(page);

//   /* -------------------- Initial State -------------------- */

//   const excelTemplateButton = page.getByRole('button', {
//     name: 'Excel template (.xlsx)',
//   });

//   await expect(excelTemplateButton.first()).toBeVisible({ timeout: 20000 });

//   /* -------------------- Verify Download Works -------------------- */

//   const downloadPromise = page.waitForEvent('download', {
//     timeout: 30000,
//   });

//   await excelTemplateButton.first().click();

//   const download = await downloadPromise;

//   // Assert downloaded file is .xlsx
//   const downloadedFileName = download.suggestedFilename();
//   expect(downloadedFileName.endsWith('.xlsx')).toBeTruthy();

//   /* -------------------- Open Configure Modal -------------------- */

//   const configureButton = page.getByRole('button', { name: 'Configure' });
//   await expect(configureButton).toBeEnabled({ timeout: 60000 });
//   await configureButton.click();

//   await configModal.expectVisible();

//   /* -------------------- Enable Disable Excel Templates -------------------- */

//   await configModal.setCheckboxByLabel('Disable Excel Templates', true);

//   /* -------------------- Apply Configuration -------------------- */

//   await configModal.apply();
//   await configModal.expectHidden();

//   /* -------------------- Assert Button Is Gone -------------------- */

//   await expect(excelTemplateButton).toHaveCount(0);
// });







// test('Allow Manual Input shows Manual entry button on main page', async ({ page }) => {
//   test.setTimeout(120000);

//   const configModal = new ConfigureModal(page);

//   /* -------------------- Open Configure Modal -------------------- */

//   const configureButton = page.getByRole('button', { name: 'Configure' });

//   // Wait until Configure is truly clickable (spinner-safe)
//   await expect(configureButton).toBeEnabled({ timeout: 60000 });
//   await configureButton.click();

//   await configModal.expectVisible();

//   /* -------------------- Enable Allow Manual Input -------------------- */

//   await configModal.setCheckboxByLabel('Allow Manual Input', true);

//   /* -------------------- Apply Configuration -------------------- */

//   await configModal.apply();
//   await configModal.expectHidden();

//   /* -------------------- Assert Main Page -------------------- */

//     const uploadRoot = page.locator('#nuvo-upload-area-root-product_data');

// const manualEntryButton = uploadRoot.getByRole('button', {
//   name: 'Manual entry',
// });

// await manualEntryButton.waitFor({
//   state: 'visible',
//   timeout: 30000,
// });

// });








// test('Manual entry only works with license key and Developer Mode', async ({ page }) => {
//   const configModal = new ConfigureModal(page);

//     /* -------------------- Assert Initial State -------------------- */

//     const uploadTexts = page.getByText('Upload', { exact: true });
//     await expect(uploadTexts.first()).toBeVisible({ timeout: 20000 });

//     /* -------------------- Open Configure Modal -------------------- */

//     const configureButton = page.getByRole('button', { name: 'Configure' });
//     await expect(configureButton).toBeEnabled({ timeout: 30000 });
//     await configureButton.click();

//     await configModal.expectVisible();
//   /* -------------------- Enable Manual Entry (no license) -------------------- */

//   await configModal.setCheckboxByLabel('Allow Manual Input', true);
//   await configModal.apply();
//   await configModal.expectHidden();

//   const uploadRoot = page.locator('#nuvo-upload-area-root-product_data');
//   const manualEntryButton = uploadRoot.getByRole('button', {
//     name: 'Manual entry',
//   });

//   await manualEntryButton.waitFor({ state: 'visible', timeout: 30000 });
//   await manualEntryButton.click();

//   const invalidKeyToast = page.getByText('Invalid license key');
//   await expect(invalidKeyToast).toBeVisible({ timeout: 15000 });

//   /* -------------------- Add license key (still no Dev Mode) -------------------- */

//   await page.reload();
//       await expect(
//       page.locator('.nuvo-spinner__inner')
//     ).toHaveCount(0, { timeout: 30000 });
//       await expect(configureButton).toBeEnabled({ timeout: 30000 });
//     await configureButton.click();
//     await configModal.expectVisible();

//   await configModal.setLicenseKey(
//     'CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E='
//   );
//   await configModal.apply();
//   await configModal.expectHidden();

//   await manualEntryButton.click();
//   await expect(invalidKeyToast).toBeVisible({ timeout: 15000 });

//   /* -------------------- Enable Developer Mode -------------------- */

//   await page.reload();
//       await expect(
//       page.locator('.nuvo-spinner__inner')
//     ).toHaveCount(0, { timeout: 30000 });
//     await expect(configureButton).toBeEnabled({ timeout: 30000 });
//     await configureButton.click();
//     await configModal.expectVisible();

//   await configModal.setDeveloperMode(true);
//   await configModal.apply();
//   await configModal.expectHidden();

//   /* -------------------- Manual Entry works -------------------- */

//   await manualEntryButton.click();

//   const dropdown = page.locator('.custom-dropdown-renderer').first();
//   await expect(dropdown).toBeVisible({ timeout: 20000 });

//   await dropdown.click();
//   await page.getByText('fresh: 0° to 2°C').click();

//   // Optional strong assertion
//   await expect(
//     page.getByRole('row', { name: /fresh/i })
//   ).toBeVisible();
// });










// test('Multiple File Upload allows uploading two documents', async ({ page }) => {
//   const configModal = new ConfigureModal(page);

//   /* -------------------- Open Configure Modal -------------------- */


//   const configureButton = page.getByRole('button', { name: 'Configure' });
//   await expect(configureButton).toBeEnabled({ timeout: 30000 });
//   await configureButton.click();

//   await configModal.expectVisible();

//   /* -------------------- Enable Configuration -------------------- */

//   await configModal.setCheckboxByLabel('Multiple File Upload', true);

//   await configModal.setLicenseKey(
//     'CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E='
//   );

//   await configModal.setCheckboxByLabel('Developer Mode', true);

//   await configModal.apply();
//   await configModal.expectHidden();

//   /* -------------------- Assert Developer Mode Enabled -------------------- */

//   await expect(
//     page.locator('#nuvo-dev-banner-root-product_data #nuvo-dev-banner-icon')
//   ).toBeVisible({ timeout: 30000 });

//   /* -------------------- Upload Multiple Files -------------------- */

//   const uploadRoot = page.locator('#nuvo-upload-area-root-product_data');

//   await expect(
//     uploadRoot.getByRole('button', { name: 'Select file' })
//   ).toBeEnabled({ timeout: 15000 });
//   await uploadRoot
//     .getByRole('button', { name: 'Select file' })
//     .click();

//   const fileInput = page.locator('input[type="file"]').last();
//   await fileInput.waitFor({ state: 'attached', timeout: 20000 });

//   const file1 = path.resolve(__dirname, '../fixtures/product_data.xlsx');
//   const file2 = path.resolve(__dirname, '../fixtures/dummy_data.xlsx');

//   // Upload BOTH files at once
//   await fileInput.setInputFiles([file1, file2]);

//   /* ------------------- step badge ---------------------- */
//       const stepBadge = (index: number) =>
//     page.locator('rect').nth(index);

//   const waitForStep = async (index: number) => {
//     await expect(stepBadge(index)).toBeVisible({ timeout: 30000 });
//     };

//     await waitForStep(2);


//   /* -------------------- Assert Both Files Are Queued -------------------- */

// const uploadedFilesContainer = page.locator(
//   'div.overflow-y-auto.space-y-1'
// );


// await expect(
//   uploadedFilesContainer.getByText('product_data.xlsx', { exact: false })
// ).toBeVisible({ timeout: 30000 });

// await expect(
//   uploadedFilesContainer.getByText('dummy_data.xlsx', { exact: false })
// ).toBeVisible({ timeout: 30000 });
// });










// test('Allow Custom Options enables upload and completes header selection', async ({ page }) => {
//   const configModal = new ConfigureModal(page);

//   /* -------------------- Open Configure Modal -------------------- */

//   const configureButton = page.getByRole('button', { name: 'Configure' });

//  await expect(configureButton).toBeVisible({ timeout: 30000 });
//  await expect(configureButton).toBeEnabled({ timeout: 30000 });
 
//  await configureButton.click();
 
//  await configModal.setCheckboxByLabel('Allow Custom Options', true);

//    // Configure values
//    await configModal.setLicenseKey(
//      'CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E='
//    );
 
//    await page.getByText('Developer Mode').click();
//    await configModal.setTargetDataModel('test tdm 007');
 
//    await configModal.apply();
//    await configModal.expectHidden();
 
//    // Assert developer mode enabled
//    await expect(
//      page.locator('#nuvo-dev-banner-root-product_data #nuvo-dev-banner-icon')
//    ).toBeVisible({ timeout: 20000 });
 
//    /* -------------------------- Upload --------------------------- */
 
//    const filePath = path.resolve(__dirname, '../fixtures/product_data.xlsx');
 
//    const uploadRoot = page.locator('#nuvo-upload-area-root-product_data');
 
//    await expect(
//      uploadRoot.getByRole('button', { name: 'Select file' })
//    ).toBeEnabled({ timeout: 15000 });
 
//    await uploadRoot
//      .getByRole('button', { name: 'Select file' })
//      .click();
 
//    const fileInput = page.locator('input[type="file"]').first();
//    await fileInput.waitFor({ state: 'attached', timeout: 15000 });
//    await fileInput.setInputFiles(filePath);
 
//    /* ------------------- Helper: step badge ---------------------- */
 
//    const stepBadge = (index: number) =>
//      page.locator('rect').nth(index);
 
//    const waitForStep = async (index: number) => {
//      await expect(stepBadge(index)).toBeVisible({ timeout: 30000 });
//    };
 
//    /* ------------------ Upload complete -------------------------- */
 
//    await waitForStep(2);
 
//    /* ------------------ Subsheet selection ----------------------- */
 
//    const subsheet = page
//     .locator('div.rounded-medium.border-1')
//     .filter({ hasText: 'sheet-1' })
//     .filter({ hasText: 'product_data' })
//     .first();
 
//    await expect(subsheet).toBeVisible({ timeout: 20000 });
//    await subsheet.click();
 
//    const continueButton = page.getByRole('button', { name: 'Continue' });
 
//    await expect(continueButton).toBeEnabled({ timeout: 15000 });
//    await continueButton.click();
 
//    await waitForStep(3);
 
//    /* ------------------ Header selection ------------------------- */
 
//    await expect(continueButton).toBeEnabled({ timeout: 15000 });
//    await continueButton.click();
 
//    await waitForStep(4);
// /* ------------------ Custom Option Dropdown ------------------ */

// const ambientDropdown = page.getByText('Ambient 20-25C', { exact: true });
// await expect(ambientDropdown).toBeVisible({ timeout: 20000 });
// await ambientDropdown.click();

// const createNewOption = page
//   .getByText('Create new option', { exact: true });
// //   .locator('..')
// //   .locator('..');

// await expect(createNewOption).toBeVisible({ timeout: 20000 });
// await createNewOption.click();

// /* ------------------ Create Option Modal ------------------ */

// await expect(
//   page.getByText('Option name', { exact: true })
// ).toBeVisible({ timeout: 20000 });

// await expect(
//   page.getByText('Option type', { exact: true })
// ).toBeVisible({ timeout: 20000 });


// });

});
