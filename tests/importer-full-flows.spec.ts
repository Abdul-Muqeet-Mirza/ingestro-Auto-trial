import { test, expect } from '@playwright/test';
import path from 'path';
import { ImporterMainPage } from '../pages/ImporterMainPage';
import { ConfigureModalPage } from '../pages/ConfigureModal';
import { time } from 'console';

const APP_URL = 'https://nuvo-staging:q7%21XiQz%26dRt9h%21hR@demo-staging.ingestro.com/';
const LICENSE_KEY = 'CmAheC4jV4ESjQjdDiSDmMVbvdEhMglQQvqTKo0NF+E=';
const FILE_PATH = path.resolve(__dirname, '../fixtures/product_data.xlsx');
const DUMMY_FILE_PATH = path.resolve(__dirname, '../fixtures/dummy_data.xlsx');
const PRODUCT_DATA_FILE = FILE_PATH;

test.describe('Importer Test Cases', () => {
  let mainPage: ImporterMainPage;
  let configPage: ConfigureModalPage;

  test.beforeEach(async ({ page }) => {
    mainPage = new ImporterMainPage(page);
    configPage = new ConfigureModalPage(page);
    await mainPage.goto(APP_URL);
    // Wait for spinner to disappear, retrying up to 60s
    let spinnerGone = false;
    for (let i = 0; i < 12; i++) {
      try {
        await expect(page.locator('.nuvo-spinner__inner')).toHaveCount(0, { timeout: 5000 });
        spinnerGone = true;
        break;
      } catch (e) {
        // spinner still present, wait and retry
        await page.waitForTimeout(5000);
      }
    }
    if (!spinnerGone) {
      throw new Error('Spinner did not disappear after 60 seconds');
    }
    
  });

  test('1. Enable Modal → Import Data buttons appear', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.checkboxModalEnable();
    await configPage.applyAndClose();

    await expect(mainPage.importData).toHaveCount(2);
  });

  test('2. Modal + Embed Upload Area → Download Template text appears twice', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.checkboxModalEnable();
    //await configPage.toggle('Embed Upload Area', true);
    await configPage.checkboxEmbedUploadAreaEnable();
    await configPage.applyAndClose();

    await expect(mainPage.donwloadTemplateText).toHaveCount(2);
  });

  test('3. Disable Excel Templates → Excel button disappears', async () => {
    await expect(mainPage.excelTemplateButton).toHaveCount(2);

    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.checkboxDisableExcelTemplatesEnable();
    await configPage.applyAndClose();

    await expect(mainPage.excelTemplateButton).not.toBeVisible();
  });

  test('4. Allow Manual Input → Manual entry button appears', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.checkboxAllowManualInputEnable();
    await configPage.applyAndClose();

    await expect(mainPage.manualEntryButton).toHaveCount(2);
  });

  test('6. Full import flow with Enable Examples', async () => {
    // Configure dev mode + license
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.applyAndClose();

    // Wait for modal to close and dev mode to be enabled
    await mainPage.expectDevModeEnabled();

    // Wait for upload area to be visible (use uploadAreaRoot)
    await expect(mainPage.uploadArea).toBeVisible({ timeout: 30000 });
    await new Promise(r => setTimeout(r, 500));

    // First upload & flow
    await mainPage.uploadFile(FILE_PATH);
    await mainPage.expectOnStep('Sheet Selection');
    await mainPage.selectSheet('sheet-1');
    await mainPage.clickContinue();

    // Wait for either header selection or match columns
    // Wait for either Header Selection or Match Columns step
    let headerVisible = false;
    try {
      await mainPage.expectOnStep('Header Selection');
      headerVisible = true;
    } catch {}
    if (headerVisible) {
      await mainPage.clickContinue();
      await mainPage.expectOnStep('Match Columns');
    } else {
      await mainPage.expectOnStep('Match Columns');
    }
    await mainPage.clickConfirm();
    await mainPage.expectOnStep('Review Entries');
    await mainPage.clickCompleteImport();
    await mainPage.confirmReadyToSubmit();
    await mainPage.expectSuccessfulImport();

    // Enable Examples & repeat
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.checkboxEnableExamplesEnable();
    await configPage.applyAndClose();
    await mainPage.expectDevModeEnabled();

    // Wait for upload area to be visible (use uploadAreaRoot)
    await expect(mainPage.uploadArea).toBeVisible({ timeout: 30000 });
    await new Promise(r => setTimeout(r, 500));

    // 2nd upload & flow
    await mainPage.uploadFile(FILE_PATH);
    await mainPage.expectOnStep('Sheet Selection');
    await mainPage.selectSheet('sheet-1');
    await mainPage.clickContinue();

    // Wait for either header selection or match columns
    // Wait for either Header Selection or Match Columns step
    try {
      await mainPage.expectOnStep('Header Selection');
      headerVisible = true;
    } catch {}
    if (headerVisible) {
      await mainPage.clickContinue();
      await mainPage.expectOnStep('Match Columns');
    } else {
      await mainPage.expectOnStep('Match Columns');
    }
    await mainPage.clickConfirm();
    await mainPage.expectOnStep('Review Entries');
    await mainPage.exampleRowIsVisible();
    
  });

test('7. Hover sheet-1 card → Preview button → Preview sheet modal', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.applyAndClose();

    // Wait for modal to close and dev mode to be enabled
    await mainPage.expectDevModeEnabled();

    // Wait for upload area to be visible (use uploadAreaRoot)
    await expect(mainPage.uploadArea).toBeVisible({ timeout: 30000 });
    await new Promise(r => setTimeout(r, 500));

    // First upload & flow
    await mainPage.uploadFile(FILE_PATH);
    await mainPage.expectOnStep('Sheet Selection');

    const sheetCard = mainPage.pageInstance
      .locator('div.rounded-medium.border-1')
      .filter({ hasText: 'sheet-1' })
      .first();

    await sheetCard.hover();
    const previewBtn = sheetCard.locator('button').locator('svg.lucide-eye');
    await expect(previewBtn).toBeVisible({ timeout: 10000 });

    await previewBtn.click();

    await expect(mainPage.pageInstance.getByRole('heading', { name: 'Preview sheet' })).toBeVisible({ timeout: 15000 });
  });

  // ────────────────────────────────────────────────────────────────
  // 8. Multiple File Upload → Add file button visible
  // ────────────────────────────────────────────────────────────────
  test('8. Multiple File Upload → Add file button appears', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
   await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.enableMultipleFileUpload();
    await configPage.applyAndClose();

    await mainPage.uploadFile(FILE_PATH);
    await mainPage.expectOnStep('Sheet Selection');

    await expect(mainPage.addFileButton).toBeVisible();
  });

  // ────────────────────────────────────────────────────────────────
  // 9. Multiple File Upload → Both files listed
  // ────────────────────────────────────────────────────────────────
  test('9. Multiple File Upload → Both files names visible', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.enableMultipleFileUpload();
    await configPage.applyAndClose();

    await mainPage.uploadFile([DUMMY_FILE_PATH, FILE_PATH]);

    await expect(mainPage.pageInstance.locator('span.text-color-primary').filter({ hasText: 'dummy_data.xlsx' })).toBeVisible();
    await expect(mainPage.pageInstance.locator('span.text-color-primary').filter({ hasText: 'product_data.xlsx' })).toBeVisible();
  });

  // ────────────────────────────────────────────────────────────────
  // 10. Join Sheets flow with multiple files
  // ────────────────────────────────────────────────────────────────
  // test('10. Join Sheets flow with multiple files', async () => {
  //   await mainPage.openConfigureModal();
  //   await configPage.waitForVisible();
  //   await configPage.setLicenseKey(LICENSE_KEY);
  //   await configPage.toggleCheckbox(configPage.checkboxDeveloperMode, true);
  //   await configPage.selectTargetDataModel('test tdm 007');
  //   await configPage.toggleCheckbox(configPage.checkboxMultipleFileUpload, true);
  //   await configPage.applyAndClose();

  //   await mainPage.uploadFile([PRODUCT_DATA_FILE, DUMMY_DATA_FILE]);
  //   await mainPage.expectOnStep('Sheet Selection');

  //   await mainPage.selectSheet('sheet-1');
  //   await mainPage.selectSheet('Sheet'); // dummy_data
  //   await mainPage.clickContinue();

  //   await mainPage.expectOnStep('Join Sheets');
  //   await expect(mainPage.getByText('No sheet joined')).toBeVisible();

  //   const sheet1Card = mainPage.page.locator('div.rounded-medium.border-1').filter({ hasText: 'sheet-1' }).first();
  //   await sheet1Card.locator('button').locator('svg.lucide-plus').click();

  //   const joinDataBtn = mainPage.page.getByRole('button', { name: 'Join data' });
  //   await joinDataBtn.click();

  //   await expect(mainPage.getByRole('heading', { name: 'Join Sheets' })).toBeVisible();

  //   await mainPage.getByRole('button', { name: 'Select column' }).click();
  //   await mainPage.page.getByRole('option').first().click();

  //   await mainPage.getByRole('button', { name: 'Select output column' }).click();
  //   await mainPage.page.getByRole('option').first().click();

  //   await mainPage.getByRole('button', { name: 'Join' }).click();

  //   // Assert join happened (no "No sheet joined" anymore)
  //   await expect(mainPage.getByText('No sheet joined')).not.toBeVisible();
  // });

  // ────────────────────────────────────────────────────────────────
  // 11. Allow Custom Columns → Add new column in Review
  // ────────────────────────────────────────────────────────────────
  test('11. Allow Custom Columns → Add "test column" in Review', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
      await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.checkboxAllowCustomColumnsEnable();
      await configPage.waitForVisible();
  
    await configPage.applyAndClose()
    await mainPage.uploadFile(FILE_PATH);
    await mainPage.expectOnStep('Sheet Selection');
    await mainPage.selectSheet('sheet-1');
    await mainPage.clickContinue();

    // Wait for either header selection or match columns
    // Wait for either Header Selection or Match Columns step
    let headerVisible = false;
    try {
      await mainPage.expectOnStep('Header Selection');
      headerVisible = true;
    } catch {}
    if (headerVisible) {
      await mainPage.clickContinue();
      await mainPage.expectOnStep('Match Columns');
    } else {
      await mainPage.expectOnStep('Match Columns');
    }
    await mainPage.clickConfirm();
    await mainPage.expectOnStep('Review Entries');

    // Add new column
    await mainPage.clickAddColumnButton();
    await mainPage.createNewColumn('test column');
    await mainPage.expectColumnAdded('test column');
  });

  // ────────────────────────────────────────────────────────────────
  // 12. Automatic Header Detection → Header Selection skipped
  // ────────────────────────────────────────────────────────────────
  test('12. Automatic Header Detection → Header Selection step skipped', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
      await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.checkboxAutomaticHeaderDetectionEnable();
      await configPage.waitForVisible();
  
    await configPage.applyAndClose()
    await mainPage.uploadFile(FILE_PATH);
    await mainPage.expectOnStep('Sheet Selection');
    await mainPage.selectSheet('sheet-1');
    await mainPage.clickContinue();

    await expect(mainPage.stepHeaderSelection).not.toBeVisible();

    await mainPage.expectOnStep('Match Columns'); // Header skipped
  });

  // ────────────────────────────────────────────────────────────────
  // 13. Disable Templates → Both template buttons disappear
  // ────────────────────────────────────────────────────────────────
  test('13. Disable Templates → Excel & CSV buttons gone', async () => {
    await expect(mainPage.excelTemplateButton).toBeVisible();
    await expect(mainPage.csvTemplateButton).toBeVisible();

    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.checkboxDisableTemplatesEnable();
    await configPage.applyAndClose();

    await expect(mainPage.excelTemplateButton).not.toBeVisible();
    await expect(mainPage.csvTemplateButton).not.toBeVisible();
  });

  // ────────────────────────────────────────────────────────────────
  // 14. Prompt + Contextual Engine → Use Contextual Engine modal
  // ────────────────────────────────────────────────────────────────
  test('14. Prompt + Contextual Engine → Use Contextual Engine modal appears', async () => {
    await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.checkboxPromptsEnable();
    await configPage.setContextualEngine('Prompt');
    await configPage.applyAndClose();

    await mainPage.uploadFile(PRODUCT_DATA_FILE);
    await mainPage.selectSheet('sheet-1');
    await mainPage.clickContinue();

    await expect(mainPage.pageInstance.locator('p').filter({ hasText: 'Use Contextual Engine' })).toBeVisible({ timeout: 20000 });
  });

//   // ────────────────────────────────────────────────────────────────
//   // 15. Contextual Engine Enabled → Switch to manual import & skip to Review
//   // ────────────────────────────────────────────────────────────────
  test('15. Contextual Engine Enabled → Skips to Review Entries', async () => {
   await mainPage.openConfigureModal();
    await configPage.waitForVisible();
    await configPage.setLicenseKey(LICENSE_KEY);
    await configPage.checkboxDeveloperModeEnable();
    await configPage.setTargetDataModel('test tdm 007');
    await configPage.checkboxPromptsEnable();
    await configPage.setContextualEngine('Prompt');
    await configPage.applyAndClose();

    await mainPage.uploadFile(PRODUCT_DATA_FILE);
    await mainPage.selectSheet('sheet-1');
    await mainPage.clickContinue();

    await mainPage.pageInstance.getByRole('button', { name: 'Use Contextual Engine' }).click();
    await expect(mainPage.pageInstance.locator('xpath=/html/body/div[1]/div/div/div/main/div/div/div[2]/div[1]/div/div[3]/div/div/button')).toBeVisible({ timeout: 10000 });
    await mainPage.expectOnStep('Review Entries');
  });

  // ────────────────────────────────────────────────────────────────
  // 16. Change Title in config → Upload text updates on main page
  // ────────────────────────────────────────────────────────────────
  test('16. Change Title to "Test Upload" → Main page title updates', async () => {
    await expect(mainPage.pageInstance.getByRole('heading', { name: 'Upload' }).first()).toBeVisible();

    await mainPage.openConfigureModal();
    await configPage.waitForVisible();

    await configPage.setTitle('Test Upload');
    await configPage.applyAndClose();

    await expect(mainPage.pageInstance.getByRole('heading', { name: 'Test Upload' }).first()).toBeVisible();
  });
});
