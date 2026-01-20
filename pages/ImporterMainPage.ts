import { Page, Locator, expect } from '@playwright/test';
import path from 'path';
import { BasePage } from './BasePage';

export class ImporterMainPage extends BasePage {
  // Main controls
  readonly configureButton: Locator;
  readonly devBanner: Locator;

  // Upload area (main)
  readonly uploadWrapper: Locator;
  readonly uploadArea: Locator;
  readonly selectFileButton: Locator;
  readonly fileInput: Locator;
  readonly excelTemplateButton: Locator;
  readonly csvTemplateButton: Locator;
  readonly importData: Locator;

  // Uploaded files & sheet cards
  readonly uploadedFilesList: Locator;

  // Stepper
  readonly stepperRoot: Locator;
  readonly stepUpload: Locator;
  readonly stepSheetSelection: Locator;
  readonly stepHeaderSelection: Locator;
  readonly stepMatchColumns: Locator;
  readonly stepReviewEntries: Locator;

  // Common step buttons
  readonly continueButton: Locator;
  readonly confirmButton: Locator;
  readonly completeImportButton: Locator;

  // Final modals
  readonly readyToSubmitTitle: Locator;
  readonly importRowsButton: Locator;
  readonly successMessage: Locator;
  readonly doneButton: Locator;
  readonly addFileButton: Locator;

  readonly donwloadTemplateText: Locator;
  readonly manualEntryButton: Locator;
  readonly exampleRow: Locator;

  // Add column
  readonly addColumnButton: Locator;
  readonly createNewColumnModal: Locator;
  readonly columnNameInput: Locator;
  readonly createColumnButton: Locator;

  constructor(page: Page) {
    super(page);

    // Main
    this.configureButton = page.getByRole('button', { name: 'Configure' });
    this.devBanner = page.locator('#nuvo-dev-banner-root-product_data');

    // Upload
    this.importData = page.getByRole('button', { name: 'Import data' });
    this.uploadArea = page.locator('#nuvo-upload-area-root-product_data');

    // ✅ FIX 1: Proper upload wrapper (contains hidden input)
    this.uploadWrapper = page.locator(
      'div[role="presentation"]:has(#nuvo-upload-area-root-product_data)'
    );

    // ❌ keep existing button locator (not used for upload)
    this.selectFileButton = this.uploadArea.getByRole('button', { name: 'Select file' });

    // ✅ FIX 2: Correct hidden file input locator (sibling, not child)
    this.fileInput = this.uploadWrapper.locator('input[type="file"]');

    this.excelTemplateButton = page
      .getByRole('button', { name: 'Excel template (.xlsx)' })
      .first();

    this.csvTemplateButton = page
      .getByRole('button', { name: 'CSV template' })
      .first();

    this.uploadedFilesList = page.locator(
      '.mb-2.min-h-0.flex-shrink.flex-grow.space-y-1.overflow-y-auto.extra-scope-1sd8lk9'
    );

    // Stepper
    this.stepperRoot = page.locator('#nuvo-stepper-root-product_data');
    this.stepUpload = this.stepperRoot.getByText('Upload', { exact: true });
    this.stepSheetSelection = this.stepperRoot.getByText('Sheet Selection', { exact: true });
    this.stepHeaderSelection = this.stepperRoot.getByText('Header Selection', { exact: true });
    this.stepMatchColumns = this.stepperRoot.getByText('Match Columns', { exact: true });
    this.stepReviewEntries = this.stepperRoot.getByText('Review Entries', { exact: true });

    // Step buttons
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    this.completeImportButton = page.getByRole('button', { name: 'Complete import' });

    // Final modals
    this.readyToSubmitTitle = page.getByText('Ready to submit?');
    this.importRowsButton = page.getByRole('button', { name: 'Import rows' });
    this.successMessage = page.getByText('Successful import');
    this.doneButton = page.getByRole('button', { name: 'Done' });
    this.addFileButton = this.page.locator('text=Add file');

    this.donwloadTemplateText = page.getByText('Download Template', { exact: true });
    this.manualEntryButton = page.getByRole('button', { name: 'Manual Entry' });
    this.exampleRow = page.locator('xpath=/html/body/div[1]/div/div/div/main/div/div/div[2]/div[1]/div/div[1]/div/div/div/div/div[2]/div[1]/div/div[1]/div[2]/div[1]/div[5]/div/div/div/table/thead/tr/th');

    // Add column
    this.addColumnButton = page.locator('.ht_clone_top > .wtHolder > .wtHider > .wtSpreader > .htCore > thead > tr > th:nth-child(15) > .relative > .colHeader > .justify-center');
    this.createNewColumnModal = page.getByText('Create new column');
    this.columnNameInput = page.getByPlaceholder('Column name');
    this.createColumnButton = page.getByRole('button', { name: 'Create' });
  }

  async goto(url: string) {
    await this.page.goto(url, { waitUntil: 'domcontentloaded' });
    await expect(this.configureButton).toBeVisible({ timeout: 30000 });
  }

  async openConfigureModal() {
    await expect(this.page.locator('.nuvo-spinner__inner')).toHaveCount(0, {
      timeout: 300000,
    });
    await this.safeClick(this.configureButton);
  }

  async exampleRowIsVisible() {
    await expect(this.exampleRow).toBeVisible({ timeout: 20000 });
  }

  // ✅ FIXED UPLOAD (minimal changes, correct logic)
  async uploadFile(filePath: string | string[]) {
    const paths = Array.isArray(filePath) ? filePath : [filePath];

    // Ensure uploader exists
    await expect(this.uploadArea).toBeVisible({ timeout: 30000 });

    // Ensure select file button is visible and enabled
    await expect(this.selectFileButton).toBeVisible({ timeout: 30000 });
    await expect(this.selectFileButton).toBeEnabled({ timeout: 30000 });

    // Click select file button to trigger file dialog
    await this.selectFileButton.click();

    // Ensure hidden input exists
    await expect(this.fileInput).toBeAttached({ timeout: 10000 });

    // Upload files
    await this.fileInput.setInputFiles(paths);

    // Wait for uploaded files to appear
    for (const p of paths) {
      const fileName = path.basename(p);
      await expect(this.page.locator('span.text-color-primary').filter({ hasText: fileName })).toBeVisible({ timeout: 30000 });
    }

    // Allow UI to update
    await this.page.waitForTimeout(2000);
  }

  async selectSheet(sheetName: string) {
    const card = this.page
      .locator('div.rounded-medium.border-1')
      .filter({ hasText: sheetName })
      .first();

    await expect(card).toBeVisible({ timeout: 20000 });
    await this.safeClick(card);
    await expect(card.locator('input[type="checkbox"]')).toBeChecked({ timeout: 10000 });
  }

  async clickContinue() {
    await this.safeClick(this.continueButton);
  }

  async clickConfirm() {
    await this.safeClick(this.confirmButton);
  }

  async clickCompleteImport() {
    await this.safeClick(this.completeImportButton);
  }

  async confirmReadyToSubmit() {
    await expect(this.readyToSubmitTitle).toBeVisible({ timeout: 20000 });
    await this.safeClick(this.importRowsButton);
  }

  async expectSuccessfulImport() {
    await expect(this.successMessage).toBeVisible({ timeout: 60000 });
    if (await this.doneButton.isVisible({ timeout: 50000 })) {
      await this.safeClick(this.doneButton);
    }
  }

  async expectDevModeEnabled() {
    await expect(this.devBanner).toBeVisible({ timeout: 30000 });
  }

  async expectOnStep(
    stepName:
      | 'Upload'
      | 'Sheet Selection'
      | 'Header Selection'
      | 'Match Columns'
      | 'Review Entries'
  ) {
    const step = this.stepperRoot.getByText(stepName, { exact: true });
    await expect(step).toHaveClass(/font-semibold/, { timeout: 150000 });
    await expect(step).toHaveClass(/text-color-primary/, { timeout: 150000 });
  }

  async clickAddColumnButton() {
    // Scroll to the add column button if needed
    // await this.addColumnButton.scrollIntoViewIfNeeded();
    await expect(this.addColumnButton).toBeVisible({ timeout: 10000 });
    await this.addColumnButton.click();
  }

  async createNewColumn(columnName: string) {
    await expect(this.createNewColumnModal).toBeVisible({ timeout: 10000 });
    await this.columnNameInput.fill(columnName);
    await this.createColumnButton.click();
  }

  async expectColumnAdded(columnName: string) {
    const columnHeader = this.page.locator('.ht_clone_top > .wtHolder > .wtHider > .wtSpreader > .htCore > thead > tr > th:nth-child(15) > .relative > .colHeader > .title-header');
    await expect(columnHeader).toContainText(columnName);
  }
}
