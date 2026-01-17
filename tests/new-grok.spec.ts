import { test, expect } from '@playwright/test';
import path from 'path';
import { ImporterMainPage } from '../pages/ImporterMainPage';
import { ConfigureModalPage } from '../pages/ConfigureModal';

const APP_URL = 'https://nuvo-staging:q7%21XiQz%26dRt9h%21hR@demo-staging.ingestro.com/';

test.describe('Configuration Modal & Importer Behaviors', () => {
  let mainPage: ImporterMainPage;
  let configModal: ConfigureModalPage;

  test.beforeEach(async ({ page }) => {
    mainPage = new ImporterMainPage(page);
    configModal = new ConfigureModalPage(page);

    await mainPage.goto(APP_URL);
    await mainPage.waitForPageLoad();
        await expect(
      page.locator('.nuvo-spinner__inner')
    ).toHaveCount(0, { timeout: 30000 });

  });

  test('Modal checkbox hides Upload text and shows Import data buttons', async () => {
    // Initial state
    await expect(mainPage.uploadAreaProductData.getByText('Drag your file here')).toBeVisible();

    await mainPage.openConfigureModal();
    await configModal.waitForModalToBeVisible();

    await configModal.toggleCheckbox(configModal.checkboxModal, true);
    await configModal.clickApply();

    // After apply
    await expect(mainPage.uploadAreaProductData.getByText('Drag your file here')).not.toBeVisible();
    
    const importButtons = mainPage.getImportDataButton;
    await expect(importButtons).toHaveCount(2);
    await expect(importButtons.first()).toBeVisible();
  });

  test('Modal + Embed Upload Area shows Download Template Label twice', async () => {
    await mainPage.openConfigureModal();
    await configModal.waitForModalToBeVisible();

    await configModal.toggleCheckbox(configModal.checkboxModal, true);
    await configModal.toggleCheckbox(configModal.checkboxEmbedUploadArea, true);
    await configModal.clickApply();

    const templateLabel = mainPage.getDownloadTemplateButton;
    await expect(templateLabel).toHaveCount(2); // one for each importer area
    await expect(templateLabel.first()).toBeVisible();
  });

  test('Disable Excel Templates hides Excel template (.xlsx) button', async ({ page }) => {
    // Initial state - button should exist
    const excelBtn = page.getByRole('button', { name: 'Excel template (.xlsx)' }).first();
    await expect(excelBtn).toBeVisible();

    // Download works initially
    const downloadPromise = page.waitForEvent('download');
    await excelBtn.click();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.xlsx$/);

    // Disable via config
    await mainPage.openConfigureModal();
    await configModal.waitForModalToBeVisible();

    await configModal.toggleCheckbox(configModal.checkboxDisableExcelTemplates, true);
    await configModal.clickApply();

    // Button should be gone
    await expect(excelBtn).not.toBeVisible();
  });

  test('Allow Manual Input shows Manual entry button', async () => {
    await mainPage.openConfigureModal();
    await configModal.waitForModalToBeVisible();

    await configModal.toggleCheckbox(configModal.checkboxAllowManualInput, true);
    await configModal.clickApply();

    const manualBtn = mainPage.uploadAreaProductData.getByRole('button', { name: 'Manual entry' });
    await expect(manualBtn).toBeVisible({ timeout: 20000 });
  });

  test('Multiple File Upload allows uploading two documents', async () => {
    await mainPage.openConfigureModal();
    await configModal.waitForModalToBeVisible();

    await configModal.toggleCheckbox(configModal.checkboxMultipleFileUpload, true);
    await configModal.setLicenseKey('CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E=');
    await configModal.toggleCheckbox(configModal.checkboxDeveloperMode, true);
    await configModal.clickApply();

    await mainPage.expectDeveloperModeEnabled();

    const file1 = path.resolve(__dirname, '../fixtures/product_data.xlsx');
    const file2 = path.resolve(__dirname, '../fixtures/dummy_data.xlsx');

    await mainPage.uploadFileToMainImporter([file1, file2]);

    // Wait for both files to appear in uploaded list
    const uploadedList = mainPage.UploadedFilesList;
    await expect(uploadedList.getByText('product_data.xlsx')).toBeVisible({ timeout: 25000 });
    await expect(uploadedList.getByText('dummy_data.xlsx')).toBeVisible({ timeout: 25000 });
  });

  test('Full import flow - basic upload & complete', async () => {
    // Configure first
    await mainPage.openConfigureModal();
    await configModal.waitForModalToBeVisible();

    await configModal.setLicenseKey('CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E=');
    await configModal.toggleCheckbox(configModal.checkboxDeveloperMode, true);
    await configModal.clickApply();

    await mainPage.expectDeveloperModeEnabled();

    // Upload
    const filePath = path.resolve(__dirname, '../fixtures/product_data.xlsx');
    await mainPage.uploadFileToMainImporter(filePath);

    // Sheet selection
    await mainPage.isStepActive(mainPage.stepSheetSelection);
    await mainPage.SelectSheet1stCard('sheet-1');
    await mainPage.clickContinue();

    // Header selection (if appears)
    if (await mainPage.isStepActive(mainPage.stepHeaderSelection)) {
      await mainPage.clickContinue();
    }

    // Match columns
    await mainPage.isStepActive(mainPage.stepMatchColumns);
    await mainPage.clickConfirm();

    // Review & submit
    await mainPage.isStepActive(mainPage.stepReviewEntries  );
    await mainPage.completeImportButtonClick();

    await mainPage.confirmReadyToSubmitisVisible();
    await mainPage.expectSuccessfulImport();
  });
});