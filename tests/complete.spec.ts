// import { expect, test } from '@playwright/test';
// import path from 'path';
// import { ConfigureModal } from '../pages/ConfigureModal';

// test('Configure, upload document, and complete import flow', async ({ page }) => {
//   const configModal = new ConfigureModal(page);

//   /* -------------------- App & Configuration -------------------- */

//   await page.goto(
//     'https://nuvo-staging:q7%21XiQz%26dRt9h%21hR@demo-staging.ingestro.com/',
//     { waitUntil: 'domcontentloaded' }
//   );

//   // Open Configure modal
// const configureButton = page.getByRole('button', { name: 'Configure' });

// // Wait for the spinner to disappear anywhere on the page
// await expect(
//   page.locator('.nuvo-spinner__inner')
// ).toHaveCount(0, { timeout: 30000 });

// // Now ensure button is ready
// await expect(configureButton).toBeVisible({ timeout: 30000 });
// await expect(configureButton).toBeEnabled({ timeout: 30000 });

// await configureButton.click();


//   // Configure values
//   await configModal.setLicenseKey(
//     'CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E='
//   );

//   await page.getByText('Developer Mode').click();
//   await configModal.setTargetDataModel('test tdm 007');

//   await configModal.apply();
//   await configModal.expectHidden();

//   // Assert developer mode enabled
//   await expect(
//     page.locator('#nuvo-dev-banner-root-product_data #nuvo-dev-banner-icon')
//   ).toBeVisible({ timeout: 20000 });

//   /* -------------------------- Upload --------------------------- */

//   const filePath = path.resolve(__dirname, '../fixtures/product_data.xlsx');

//   const uploadRoot = page.locator('#nuvo-upload-area-root-product_data');

//   await expect(
//     uploadRoot.getByRole('button', { name: 'Select file' })
//   ).toBeEnabled({ timeout: 15000 });

//   await uploadRoot
//     .getByRole('button', { name: 'Select file' })
//     .click();

//   const fileInput = uploadRoot.locator('input[type="file"]');
// await fileInput.waitFor({ state: 'attached', timeout: 15000 });

//   await fileInput.waitFor({ state: 'attached', timeout: 15000 });
//   await fileInput.setInputFiles(filePath);

//   /* ------------------- Helper: step badge ---------------------- */

//   const stepBadge = (index: number) =>
//     page.locator('rect').nth(index);

//   const waitForStep = async (index: number) => {
//     await expect(stepBadge(index)).toBeVisible({ timeout: 30000 });
//   };

//   /* ------------------ Upload complete -------------------------- */

//   await waitForStep(2);

//   /* ------------------ Subsheet selection ----------------------- */

//   const subsheet = page
//     .locator('div')
//     .filter({ hasText: /^sheet-1product_data\.xlsx$/ })
//     .first();

//   await expect(subsheet).toBeVisible({ timeout: 20000 });
//   await subsheet.click();

//   const continueButton = page.getByRole('button', { name: 'Continue' });

//   await expect(continueButton).toBeEnabled({ timeout: 15000 });
//   await continueButton.click();

//   await waitForStep(3);

//   /* ------------------ Header selection ------------------------- */

//   await expect(continueButton).toBeEnabled({ timeout: 15000 });
//   await continueButton.click();

//   await waitForStep(4);

//   /* ------------------ Match columns ---------------------------- */

//   const confirmButton = page.getByRole('button', { name: 'Confirm' });

//   await expect(confirmButton).toBeEnabled({ timeout: 15000 });
//   await confirmButton.click();

//   await waitForStep(5);

//   /* ------------------ Review entries --------------------------- */

//   const completeImportButton = page.getByRole('button', {
//     name: 'Complete import',
//   });

//   await expect(completeImportButton).toBeEnabled({ timeout: 15000 });
//   await completeImportButton.click();

//   /* ------------------ Ready to submit modal -------------------- */

//   const readyModal = page.getByText('Ready to submit?');
//   await expect(readyModal).toBeVisible({ timeout: 20000 });

//   const importRowsButton = page.getByRole('button', {
//     name: 'Import rows',
//   });

//   await expect(importRowsButton).toBeEnabled({ timeout: 15000 });
//   await importRowsButton.click();

//   /* ------------------ Successful import ------------------------ */

//   const successModal = page.getByText(/successful import/i);
//   await expect(successModal).toBeVisible({ timeout: 30000 });

//   const doneButton = page.getByRole('button', { name: 'Done' });
//   await expect(doneButton).toBeEnabled({ timeout: 15000 });
//   await doneButton.click();

//     /* ============================================================= */
//   /* ========== ENABLE EXAMPLES & VERIFY MATCH COLUMNS =========== */
//   /* ============================================================= */

//   // Open Configure modal again
//   await expect(
//   page.locator('.nuvo-spinner__inner')
// ).toHaveCount(0, { timeout: 30000 });
// await expect(configureButton).toBeVisible({ timeout: 30000 });
// await expect(configureButton).toBeEnabled({ timeout: 30000 });

// await configureButton.click();

//   // Enable "Enable Examples"
//   await configModal.setCheckboxByLabel('Enable Examples', true);

//   await configModal.apply();
//   await configModal.expectHidden();

//   // Assert developer mode enabled
//   const devBannerIcon = page.locator(
//   '#nuvo-dev-banner-root-product_data #nuvo-dev-banner-icon'
// );

// await devBannerIcon.waitFor({
//   state: 'attached',
//   timeout: 60000,
// });

// await expect(devBannerIcon).toBeVisible();

//   /* -------------------------- Upload Again -------------------------- */

//   await expect(
//     uploadRoot.getByRole('button', { name: 'Select file' })
//   ).toBeEnabled({ timeout: 15000 });

//   await uploadRoot
//     .getByRole('button', { name: 'Select file' })
//     .click();

//   await fileInput.waitFor({ state: 'attached', timeout: 15000 });
//   await fileInput.setInputFiles(filePath);

//   /* ------------------ Upload complete -------------------------- */

//   await waitForStep(2);

//   /* ------------------ Subsheet selection ----------------------- */

//   await expect(subsheet).toBeVisible({ timeout: 20000 });
//   await subsheet.click();

//   await expect(continueButton).toBeEnabled({ timeout: 15000 });
//   await continueButton.click();

//   await waitForStep(3);

//   /* ------------------ Header selection ------------------------- */

//   await expect(continueButton).toBeEnabled({ timeout: 15000 });
//   await continueButton.click();

//   await waitForStep(4);

//   /* ------------------ Match columns ---------------------------- */

//   await expect(confirmButton).toBeEnabled({ timeout: 15000 });
//   await confirmButton.click();

//   await waitForStep(5);

//   /* ------------------ Review entries --------------------------- */
//   await expect(
//     page.getByRole('row', { name: 'Ex.' }).nth(3)
//   ).toBeVisible({ timeout: 20000 });

// });
import { test } from '@playwright/test';
import path from 'path';
import { ConfigureModal } from '../pages/ConfigureModal';
import { ImporterMainPage } from '../pages/ImporterMainPage';

test('Configure, upload document, and complete import flow', async ({ page }) => {
  const importer = new ImporterMainPage(page);
  const configModal = new ConfigureModal(page);

  /* -------------------- App Entry -------------------- */

  await importer.goto(
    'https://nuvo-staging:q7%21XiQz%26dRt9h%21hR@demo-staging.ingestro.com/'
  );

  /* -------------------- Configure -------------------- */

  await importer.openConfigureModal();
  await configModal.expectVisible();

  await configModal.setLicenseKey(
    'CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E='
  );

  await configModal.setDeveloperMode(true);
  await configModal.setTargetDataModel('test tdm 007');

  await configModal.apply();
  await configModal.expectHidden();

  await importer.expectDeveloperModeEnabled();

  /* -------------------- Upload -------------------- */

  const filePath = path.resolve(
    __dirname,
    '../fixtures/product_data.xlsx'
  );

  await importer.uploadFile(filePath);

  /* -------------------- Sheet Selection -------------------- */

  await importer.expectStep('sheet-selection');
  await importer.selectSheetByName('sheet-1');
  await importer.clickContinue();

  /* -------------------- Header / Match (dynamic) -------------------- */

  const nextStep = await importer.waitForNextLogicalStep([
    'header-selection',
    'match-columns',
  ]);

  if (nextStep === 'header-selection') {
    await importer.clickContinue();
    await importer.expectStep('match-columns');
  }

  await importer.clickConfirm();

  /* -------------------- Review -------------------- */

  await importer.expectStep('review-entries');
  await importer.clickCompleteImport();

  /* -------------------- Submit -------------------- */

  await importer.confirmReadyToSubmit();
  await importer.expectSuccessfulImport();

  /* =====================================================
     Reconfigure: Enable Examples
     ===================================================== */

//   await importer.openConfigureModal();
//   await configModal.expectVisible();

//   await configModal.setCheckboxByLabel('Enable Examples', true);

//   await configModal.apply();
//   await configModal.expectHidden();

//   await importer.expectDeveloperModeEnabled();

//   /* -------------------- Upload Again -------------------- */

//   await importer.uploadFile(filePath);

//   await importer.expectStep('sheet-selection');
//   await importer.selectSheetByName('sheet-1');
//   await importer.clickContinue();

//   const stepAfterHeader = await importer.waitForNextLogicalStep([
//     'header-selection',
//     'match-columns',
//   ]);

//   if (stepAfterHeader === 'header-selection') {
//     await importer.clickContinue();
//   }

//   await importer.expectStep('match-columns');
//   await importer.clickConfirm();

//   await importer.expectStep('review-entries');

//   // Example row visible
//   await importer.page
//     .getByRole('row', { name: /Ex\./ })
//     .first()
//     .waitFor({ state: 'visible', timeout: 30_000 });
});
