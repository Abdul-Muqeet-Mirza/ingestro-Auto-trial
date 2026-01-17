// import { Page, Locator, expect } from '@playwright/test';

// export type ImporterStep =
//   | 'upload'
//   | 'sheet-selection'
//   | 'header-selection'
//   | 'match-columns'
//   | 'review-entries';

// export class ImporterMainPage {
//   readonly page: Page;

//   /* -------------------- Core Roots -------------------- */

//   readonly configureButton: Locator;
//   readonly stepperRoot: Locator;
//   readonly uploadAreaRoot: Locator;
//   readonly fileInput: Locator;

//   constructor(page: Page) {
//     this.page = page;

//     // Configure button
//     this.configureButton = page
//       .locator('.nuvo-sdk__configure')
//       .getByRole('button', { name: 'Configure' });

//     // Stepper
//     this.stepperRoot = page.locator(
//       '#nuvo-stepper-root-product_data'
//     );

//     // Upload area
//     this.uploadAreaRoot = page.locator(
//       '#nuvo-upload-area-root-product_data'
//     );

//     // Hidden file input inside upload area
//     this.fileInput = this.uploadAreaRoot.locator(
//       'input[type="file"]'
//     ).first();
//   }

//   /* =====================================================
//      Navigation / Entry Points
//      ===================================================== */

//   async goto(url: string) {
//     await this.page.goto(url, {
//       waitUntil: 'domcontentloaded',
//     });
//     await this.waitForAppReady();
//   }

//   async waitForAppReady() {
//     // Wait for any global spinner to disappear
//     await expect(
//       this.page.locator('.nuvo-spinner__inner')
//     ).toHaveCount(0, { timeout: 60_000 });

//     await expect(this.configureButton).toBeVisible({
//       timeout: 30_000,
//     });
//     await expect(this.configureButton).toBeEnabled({
//       timeout: 30_000,
//     });
//   }

//   async openConfigureModal() {
//     await this.configureButton.click();
//   }

//   /* =====================================================
//      Upload
//      ===================================================== */

// //   async expectUploadAreaVisible() {
// //     await expect(this.uploadAreaRoot).toBeVisible({
// //       timeout: 30_000,
// //     });
// //   }

// //   async uploadFile(filePath: string) {
// //     await this.expectUploadAreaVisible();

// //     const selectFileButton =
// //       this.uploadAreaRoot.getByRole('button', {
// //         name: 'Select file',
// //       });

// //     await expect(selectFileButton).toBeEnabled({
// //       timeout: 30_000,
// //     });

// //     await selectFileButton.click();
// //     const fileInput = this.uploadAreaRoot.locator('input[type="file"]').first();

// //     await fileInput.waitFor({ state: 'attached', timeout: 30_000 });
// //     await fileInput.setInputFiles(filePath);
// //   }
//   async expectUploadAreaVisible() {
//     await expect(this.uploadAreaRoot).toBeVisible({ timeout: 30_000 });
//   }

//   /** Upload a single file */
//   async uploadFile(filePath: string) {
//     await this.expectUploadAreaVisible();

//     // Dynamically locate the hidden file input
//     const fileInput = this.uploadAreaRoot.locator('input[type="file"]').first();

//     // Force attach file even if input is hidden
//     await fileInput.setInputFiles(filePath, { noWaitAfter: true });

//     // Optional: wait until UI shows file name
//     await expect(this.uploadAreaRoot.getByText(filePath.split(/[/\\]/).pop() || '')).toBeVisible({
//       timeout: 30_000,
//     });
//   }

//   /** Upload multiple files */
//   async uploadMultipleFiles(filePaths: string[]) {
//     await this.expectUploadAreaVisible();

//     const fileInput = this.uploadAreaRoot.locator('input[type="file"]').last();
//     await fileInput.setInputFiles(filePaths, { noWaitAfter: true });

//     // Optional: assert both files queued
//     for (const filePath of filePaths) {
//       await expect(this.uploadAreaRoot.getByText(filePath.split(/[/\\]/).pop() || '')).toBeVisible({
//         timeout: 30_000,
//       });
//     }
//   }

//   /* =====================================================
//      Step Detection (ROBUST & DYNAMIC)
//      ===================================================== */

//   /**
//    * Maps logical steps to visible UI anchors.
//    * These anchors exist even when steps are skipped.
//    */
//   private stepAnchors: Record<ImporterStep, () => Locator> =
//     {
//       upload: () =>
//         this.page.getByRole('heading', { name: 'Upload' }),

//       'sheet-selection': () =>
//         this.page.getByRole('heading', {
//           name: 'Sheet Selection',
//         }),

//       'header-selection': () =>
//         this.page.getByRole('heading', {
//           name: 'Header Selection',
//         }),

//       'match-columns': () =>
//         this.page.getByRole('heading', {
//           name: 'Match Columns',
//         }),

//       'review-entries': () =>
//         this.page.getByRole('heading', {
//           name: 'Review Entries',
//         }),
//     };

//   async expectStep(step: ImporterStep) {
//     const anchor = this.stepAnchors[step]();
//     await expect(anchor).toBeVisible({
//       timeout: 60_000,
//     });
//   }

//   async waitForAnyStep(
//     steps: ImporterStep[]
//   ): Promise<ImporterStep> {
//     for (const step of steps) {
//       try {
//         await this.expectStep(step);
//         return step;
//       } catch {
//         /* continue */
//       }
//     }

//     throw new Error(
//       `None of the expected steps appeared: ${steps.join(
//         ', '
//       )}`
//     );
//   }

//   /**
//    * Used when steps may be skipped due to configuration.
//    * Example: header-selection skipped if auto-detect is ON
//    */
//   async waitForNextLogicalStep(
//     possibleNextSteps: ImporterStep[]
//   ) {
//     return this.waitForAnyStep(possibleNextSteps);
//   }

//   /* =====================================================
//      Common Step Actions
//      ===================================================== */

//   async clickContinue() {
//     const continueButton = this.page.getByRole(
//       'button',
//       { name: 'Continue' }
//     );

//     await expect(continueButton).toBeEnabled({
//       timeout: 30_000,
//     });

//     await continueButton.click();
//   }

//   async clickConfirm() {
//     const confirmButton = this.page.getByRole(
//       'button',
//       { name: 'Confirm' }
//     );

//     await expect(confirmButton).toBeEnabled({
//       timeout: 30_000,
//     });

//     await confirmButton.click();
//   }

//   async clickCompleteImport() {
//     const completeImportButton =
//       this.page.getByRole('button', {
//         name: 'Complete import',
//       });

//     await expect(completeImportButton).toBeEnabled({
//       timeout: 30_000,
//     });

//     await completeImportButton.click();
//   }

//   /* =====================================================
//      Sheet Selection
//      ===================================================== */

//   async selectSheetByName(
//     sheetName: string
//   ) {
//     const sheetCard = this.page
//       .locator('div')
//       .filter({ hasText: sheetName })
//       .first();

//     await expect(sheetCard).toBeVisible({
//       timeout: 30_000,
//     });

//     await sheetCard.click();
//   }

//   /* =====================================================
//      Review / Completion
//      ===================================================== */

//   async confirmReadyToSubmit() {
//     const readyModal = this.page.getByText(
//       'Ready to submit?'
//     );

//     await expect(readyModal).toBeVisible({
//       timeout: 30_000,
//     });

//     const importRowsButton =
//       this.page.getByRole('button', {
//         name: 'Import rows',
//       });

//     await expect(importRowsButton).toBeEnabled({
//       timeout: 30_000,
//     });

//     await importRowsButton.click();
//   }

//   async expectSuccessfulImport() {
//     const successModal = this.page.getByText(
//       /successful import/i
//     );

//     await expect(successModal).toBeVisible({
//       timeout: 60_000,
//     });

//     const doneButton = this.page.getByRole(
//       'button',
//       { name: 'Done' }
//     );

//     await expect(doneButton).toBeEnabled({
//       timeout: 30_000,
//     });

//     await doneButton.click();
//   }

//   /* =====================================================
//      Developer Mode / Session Signals
//      ===================================================== */

//   async expectDeveloperModeEnabled() {
//     const devBannerIcon = this.page.locator(
//       '#nuvo-dev-banner-root-product_data #nuvo-dev-banner-icon'
//     );

//     await devBannerIcon.waitFor({
//       state: 'attached',
//       timeout: 60_000,
//     });

//     await expect(devBannerIcon).toBeVisible();
//   }
// }


import { Page, Locator } from '@playwright/test';
import { expect } from '@playwright/test';
import { BasePage } from './basePage';
export class ImporterMainPage extends BasePage {

  // Locators for common elements
  readonly configureButton: Locator;
  readonly stagingReactNav: Locator;

  // Locators for action buttons (based on text, as they are dynamic)
  readonly verifyButton: Locator;
  readonly verifyNoIdentifierButton: Locator;
  readonly reloadProductDataButton: Locator;
  readonly reloadProductData1Button: Locator;
  readonly reloadNoIdentifierButton: Locator;
  readonly startNoIdentifierButton: Locator;
  readonly uploadThenStartAtHeaderButton: Locator;
  readonly uploadThenStartAtSheetSelectionButton: Locator;
  readonly uploadThenStartAtMappingButton: Locator;
  readonly uploadThenStartAtReviewButton: Locator;
  readonly startProductDataButton: Locator;
  readonly startProductData1Button: Locator;
  readonly getImportDataButton: Locator;

  // Parse data upload elements
  readonly parseDataLabel: Locator;
  readonly parseFileInput: Locator;

  // Upload area for product_data (main importer)
  readonly uploadAreaProductData: Locator;
  readonly selectFileButtonProductData: Locator;
  readonly excelTemplateButtonProductData: Locator;
  readonly csvTemplateButtonProductData: Locator;
  readonly getDownloadTemplateButton: Locator;
  readonly UploadedFilesList: Locator;
  readonly Sheet1stCard: Locator;
  readonly continueButton: Locator;
  readonly confirmButton: Locator;
  readonly completeImportButton: Locator;
  readonly importRowsButton: Locator;
  readonly doneButton: Locator;
  readonly confirmReadyToSubmit: Locator;
  readonly ImportSuccessfull: Locator;


  // Upload area for product_data_1 (secondary importer)
  readonly uploadAreaProductData1: Locator;
  readonly selectFileButtonProductData1: Locator;
  readonly excelTemplateButtonProductData1: Locator;
  readonly csvTemplateButtonProductData1: Locator;

  // Breadcrumb locators (for product_data)
  readonly breadcrumbUpload: Locator;
  readonly breadcrumbSheetSelection: Locator;
  readonly breadcrumbHeaderSelection: Locator;
  readonly breadcrumbMatchColumns: Locator;
  readonly breadcrumbReviewEntries: Locator;
  
  readonly steppperRoot: Locator;
  readonly stepUpload: Locator;
  readonly stepSheetSelection: Locator;
  readonly stepHeaderSelection: Locator;
  readonly stepMatchColumns: Locator;
  readonly stepReviewEntries: Locator;


  // Dev banner (if needed for verification)
  readonly devBanner: Locator;

  constructor(page: Page) {
    super(page);
    // Common elements
    this.configureButton = page.locator('button.nuvo-button--primary:has-text("Configure")');
    this.stagingReactNav = page.locator('span[aria-current="page"]:has-text("Staging React")');

    // Action buttons
    this.verifyButton = page.locator('button:has-text("ImporterSession.verify")');
    this.verifyNoIdentifierButton = page.locator('button:has-text("ImporterSession.verify no identifier")');
    this.reloadProductDataButton = page.locator('button:has-text("ImporterSession.reload product_data")');
    this.reloadProductData1Button = page.locator('button:has-text("ImporterSession.reload product_data_1")');
    this.reloadNoIdentifierButton = page.locator('button:has-text("ImporterSession.reload no identifier")');
    this.startNoIdentifierButton = page.locator('button:has-text("ImporterSession.start no identifier")');
    this.uploadThenStartAtHeaderButton = page.locator('button:has-text("ImporterSession.upload then start at header")');
    this.uploadThenStartAtSheetSelectionButton = page.locator('button:has-text("ImporterSession.upload then start at sheet selection")');
    this.uploadThenStartAtMappingButton = page.locator('button:has-text("ImporterSession.upload then start at mapping")');
    this.uploadThenStartAtReviewButton = page.locator('button:has-text("ImporterSession.upload then start at review")');
    this.startProductDataButton = page.locator('button:has-text("ImporterSession.start Product Data")');
    this.startProductData1Button = page.locator('button:has-text("ImporterSession.start Product Data 1")');
    this.getImportDataButton = page.getByRole('button', { name: 'Import data' });
    this.ImportSuccessfull = page.locator('text=Import successful');

    // Parse data
    this.parseDataLabel = page.locator('label.parse-data-upload-button:has-text("ImporterSession.Parse data")');
    this.parseFileInput = page.locator('input#parse-file');

    // Product Data Importer
    this.uploadAreaProductData = page.locator('#nuvo-upload-area-root-product_data');
    this.selectFileButtonProductData = this.uploadAreaProductData.locator('button:has-text("Select file")');
    this.excelTemplateButtonProductData = page.locator('button:has-text("Excel template (.xlsx)")').first();
    this.csvTemplateButtonProductData = page.locator('button:has-text("CSV template")').first();
    this.getDownloadTemplateButton = page.getByText("Download Template", { exact: true });
    this.UploadedFilesList = page.locator('div.overflow-y-auto.space-y-1');
    this.Sheet1stCard = page.locator('div.rounded-medium.border-1').filter({ hasText: 'sheet-1' }).first();
    this.continueButton = page.getByRole('button', { name: 'Continue' });
    this.confirmButton = page.getByRole('button', { name: 'Confirm' });
    this.completeImportButton = page.getByRole('button', { name: 'Complete import' });
    this.importRowsButton = page.getByRole('button', { name: 'Import rows' });
    this.doneButton = page.getByRole('button', { name: 'Done' });
    this.confirmReadyToSubmit = page.getByText('Ready to submit?');

    // Product Data 1 Importer
    this.uploadAreaProductData1 = page.locator('#nuvo-upload-area-root-product_data_1');
    this.selectFileButtonProductData1 = this.uploadAreaProductData1.locator('button:has-text("Select file")');
    this.excelTemplateButtonProductData1 = page.locator('button:has-text("Excel template (.xlsx)")').nth(1);
    this.csvTemplateButtonProductData1 = page.locator('button:has-text("CSV template")').nth(1);

    // Breadcrumbs (assuming for product_data)
    this.breadcrumbUpload = page.locator('#nuvo-stepper-root-product_data span:has-text("Upload")');
    this.breadcrumbSheetSelection = page.locator('#nuvo-stepper-root-product_data span:has-text("Sheet Selection")');
    this.breadcrumbHeaderSelection = page.locator('#nuvo-stepper-root-product_data span:has-text("Header Selection")');
    this.breadcrumbMatchColumns = page.locator('#nuvo-stepper-root-product_data span:has-text("Match Columns")');
    this.breadcrumbReviewEntries = page.locator('#nuvo-stepper-root-product_data span:has-text("Review Entries")');

    this.steppperRoot = page.locator('#nuvo-stepper-root-product_data');
    this.stepUpload = this.steppperRoot.locator('span:has-text("Upload")');
    this.stepSheetSelection = this.steppperRoot.locator('span:has-text("Sheet Selection")');
    this.stepHeaderSelection = this.steppperRoot.locator('span:has-text("Header Selection")');
    this.stepMatchColumns = this.steppperRoot.locator('span:has-text("Match Columns")');
    this.stepReviewEntries = this.steppperRoot.locator('span:has-text("Review Entries")');

    // Dev banner
    this.devBanner = page.locator('#nuvo-dev-banner-root-product_data');
  }

  // Methods for interactions
  async clickConfigure(): Promise<void> {
    await this.configureButton.waitFor({ state: 'visible' });
    await this.configureButton.click();
  }

  async clickVerify(): Promise<void> {
    await this.verifyButton.click();
  }

  // Similar methods for other buttons...
  // e.g., async clickReloadProductData(): Promise<void> { await this.reloadProductDataButton.click(); }

  async uploadFileProductData(filePath: string): Promise<void> {
    const input = this.uploadAreaProductData.locator('input[type="file"]');
    await input.waitFor({ state: 'attached' });
    await input.setInputFiles(filePath);
  }

  async clickSelectFileProductData(): Promise<void> {
    await this.selectFileButtonProductData.click();
  }
  // ...existing code...

async waitForAppReady(): Promise<void> {
  // waits for a main container or unique element to be visible
  await this.page.waitForSelector('#main-container', { state: 'visible', timeout: 10000 });
}

    async goto(url: string) {
    await this.page.goto(url, {
      waitUntil: 'domcontentloaded',
    });
    await this.waitForAppReady();
  }

  async downloadExcelTemplateProductData(): Promise<void> {
    await this.excelTemplateButtonProductData.click();
  }

  // Add similar methods for product_data_1 if needed

  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
    await this.configureButton.waitFor({ state: 'visible', timeout: 30000 });
  }
  
    async uploadFileToMainImporter(filePath: string | string[]): Promise<void> {
    await this.screenshotOnError(async () => {
      const fileInput = this.uploadAreaProductData.locator('input[type="file"]');
      
      await fileInput.waitFor({ state: 'attached', timeout: 8000 });
      await fileInput.setInputFiles(filePath);
      
      // Wait for some visual feedback that upload started/processing
      await this.page.waitForTimeout(800); // small grace period
      await expect(
        this.page.locator('text=Processing')
        .or(this.page.locator('text=Uploading'))
        .or(this.breadcrumbSheetSelection))
            .toBeVisible({ timeout: 25000 });
    }, 'upload-main-importer');
  }

  async SelectSheet1stCard(sheetName: string) {
  await this.retryAction(async () => {
    const Sheet1stCard = this.page
      .locator('div.rounded-medium.border-1')
      .filter({ hasText: sheetName })
      .first();

    await expect(Sheet1stCard).toBeVisible({ timeout: 20000 });
    await this.safeClick(Sheet1stCard);

    // Verify it's selected (checkbox inside the card)
    const checkbox = Sheet1stCard.locator('input[type="checkbox"]');
    await expect(checkbox).toBeChecked({ timeout: 10000 });
  }, 3, 1500); // retry up to 3 times with backoff
}

  async startQuickVerification() {
    await this.safeClick(this.verifyButton);
    await this.waitForNetworkIdle(12000);
  }

  async openConfigureModal() {
    await this.safeClick(this.configureButton);
    // You can wait here for modal to appear if needed
  }

  async isOnUploadStep(): Promise<boolean> {
    return this.breadcrumbUpload.isVisible();
  }
    async expectDeveloperModeEnabled() {
    const devBannerIcon = this.page.locator(
      '#nuvo-dev-banner-root-product_data #nuvo-dev-banner-icon'
    );

    await devBannerIcon.waitFor({
      state: 'attached',
      timeout: 60_000,
    });

    await expect(devBannerIcon).toBeVisible();
  }
  /**
 * Returns true if the given step is marked as COMPLETED (checkmark + primary color)
 */
async isStepCompleted(stepLocator: Locator): Promise<boolean> {
  const checkmarkIcon = stepLocator.locator('svg[data-testid="checkmark"]'); // or use path d="M14.6668 6.5L8.25016 12.9167L5.3335 10"
  const hasCheckmark = await checkmarkIcon.isVisible().catch(() => false);

  const isPrimary = await stepLocator.evaluate(el => 
    el.classList.contains('text-color-primary') && el.classList.contains('font-semibold')
  );

  return hasCheckmark && isPrimary;
}

/**
 * Returns true if the given step is the CURRENT/ACTIVE one
 */
async isStepActive(stepLocator: Locator): Promise<boolean> {
  return await stepLocator.evaluate(el => 
    el.classList.contains('font-semibold') && 
    el.classList.contains('text-color-primary') && 
    !el.previousElementSibling?.querySelector('svg[data-testid="checkmark"]') // no checkmark before it
  ).catch(() => false);
}

/**
 * Returns true if the step is visible but not yet started (gray, inactive)
 */
async isStepInactive(stepLocator: Locator): Promise<boolean> {
  return await stepLocator.evaluate(el => 
    el.classList.contains('text-gray-410')
  ).catch(() => false);
}

async clickContinue() {
    await this.safeClick(this.continueButton);}


async clickConfirm() {
    await this.safeClick(this.confirmButton);}

async completeImportButtonClick() {
    await this.safeClick(this.completeImportButton);
  }
async confirmReadyToSubmitisVisible() {
    await this.confirmReadyToSubmit.isVisible({ timeout: 30000 });
  }
async expectSuccessfulImport() {
    await expect(this.ImportSuccessfull).toBeVisible({
      timeout: 60000,
    });
    await this.safeClick(this.doneButton);
  }
}