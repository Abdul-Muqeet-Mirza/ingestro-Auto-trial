import { Page } from '@playwright/test';
import { ConfigureModalPage } from '../pages/ConfigureModal';
import { ImporterMainPage } from '../pages/ImporterMainPage';

export class ConfigurationFlow {
  private configModal: ConfigureModalPage;
  private mainPage: ImporterMainPage;

  constructor(page: Page) {
    this.configModal = new ConfigureModalPage(page);
    this.mainPage = new ImporterMainPage(page);
  }

  async enableDeveloperModeWithLicense(licenseKey: string) {
    await this.mainPage.openConfigureModal();
    await this.configModal.waitForModalToBeVisible();

    await this.configModal.setLicenseKey(licenseKey);
    await this.configModal.toggleCheckbox(this.configModal.checkboxDeveloperMode, true);
    await this.configModal.clickApply();

    await this.mainPage.expectDeveloperModeEnabled();
  }

  async enableMultipleUploadAndDevMode(licenseKey: string) {
    await this.mainPage.openConfigureModal();
    await this.configModal.waitForModalToBeVisible();

    await this.configModal.toggleCheckbox(this.configModal.checkboxMultipleFileUpload, true);
    await this.configModal.setLicenseKey(licenseKey);
    await this.configModal.toggleCheckbox(this.configModal.checkboxDeveloperMode, true);
    await this.configModal.clickApply();

    await this.mainPage.expectDeveloperModeEnabled();
  }

  // Add more, e.g. enableManualInput()
}