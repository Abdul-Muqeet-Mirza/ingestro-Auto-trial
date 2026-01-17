import { Page } from '@playwright/test';
import { ImporterMainPage } from '../pages/ImporterMainPage';

export class ImporterFlow {
  private mainPage: ImporterMainPage;

  constructor(page: Page) {
    this.mainPage = new ImporterMainPage(page);
  }

  async completeBasicImport(filePath: string | string[]) {
    await this.mainPage.uploadFileToMainImporter(filePath);
    await this.mainPage.isStepActive(this.mainPage.stepSheetSelection);
    await this.mainPage.SelectSheet1stCard('sheet-1'); // adjust if dynamic
    await this.mainPage.clickContinue();

    if (await this.mainPage.isStepActive(this.mainPage.stepHeaderSelection)) {
      await this.mainPage.clickContinue();
    }

    await this.mainPage.isStepActive(this.mainPage.stepMatchColumns);
    await this.mainPage.clickConfirm();

    await this.mainPage.isStepActive(this.mainPage.stepReviewEntries);
    await this.mainPage.completeImportButtonClick();
    await this.mainPage.confirmReadyToSubmitisVisible();
    await this.mainPage.expectSuccessfulImport();
  }

  async uploadMultipleAndVerify(filePaths: string[]) {
    await this.mainPage.uploadFileToMainImporter(filePaths);
    // Add verification for uploaded files list
    for (const path of filePaths) {
      const fileName = path.split('/').pop() || '';
      await this.mainPage.page.locator(`text=${fileName}`).waitFor({ state: 'visible', timeout: 25000 });
    }
  }

  // Add more flows as needed, e.g. manualEntryFlow()
}