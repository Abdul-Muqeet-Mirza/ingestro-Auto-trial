
import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class ConfigureModalPage extends BasePage {
  readonly modal: Locator;
  readonly applyButton: Locator;

  // Common checkboxes
  readonly checkboxModal: Locator;
  readonly checkboxEmbedUploadArea: Locator;
  readonly checkboxDisableExcelTemplates: Locator;
  readonly checkboxAllowManualInput: Locator;
  readonly checkboxMultipleFileUpload: Locator;
  readonly checkboxAllowCustomColumns: Locator;
  readonly checkboxAutomaticHeaderDetection: Locator;
  readonly checkboxDisableTemplates: Locator;
  readonly checkboxPrompts: Locator;
  readonly checkboxEnableExamples: Locator;

  readonly checkboxDeveloperMode: Locator;

  // Inputs & selects
  readonly titleInput: Locator;
  readonly licenseKeyInput: Locator;
  readonly targetDataModelSelect: Locator;
  readonly contextualEngineSelect: Locator;

  constructor(page: Page) {
    super(page);

    this.modal = page.locator('.nuvo-dialog__content[role="dialog"]');
    this.applyButton = this.modal.getByRole('button', { name: 'Apply' });

    this.checkboxModal = page.locator('.nuvo-checkbox >> text="Modal"')
    this.checkboxEmbedUploadArea = page.locator('.nuvo-checkbox >> text="Embed Upload Area"')
    this.checkboxDisableExcelTemplates = page.locator('.nuvo-checkbox >> text="Disable Excel Templates"')
    this.checkboxAllowManualInput = page.locator('.nuvo-checkbox >> text="Allow Manual Input"');
    this.checkboxMultipleFileUpload = page.locator('.nuvo-checkbox >> text="Multiple File Upload"');
    this.checkboxAllowCustomColumns = page.locator('.nuvo-checkbox >> text="Allow Custom Columns"');
    this.checkboxAutomaticHeaderDetection = page.locator('.nuvo-checkbox >> text="Automatic Header Detection"');
    this.checkboxDisableTemplates = page.locator('.nuvo-checkbox >> text="Disable Templates"');
    this.checkboxPrompts = page.locator('.nuvo-checkbox >> text="Prompts"');
    this.checkboxEnableExamples = page.locator('.nuvo-checkbox >> text="Enable Examples"');
    this.checkboxDeveloperMode = page.locator('.nuvo-checkbox >> text="Developer Mode"');

    this.titleInput = this.modal.getByRole('textbox', { name: 'Enter Title' });
    this.licenseKeyInput = this.modal.getByRole('textbox', { name: 'Enter License Key' });
    this.targetDataModelSelect = this.modal.locator('.nuvo-select:has-text("Target Data Model") .nuvo-select__toggle');
    this.contextualEngineSelect = this.modal.locator('.nuvo-select:has-text("Contextual Engine") .nuvo-select__toggle');
  }

  async waitForVisible() {
    await expect(this.modal).toBeVisible({ timeout: 15000 });
  }

  async checkboxDisableExcelTemplatesEnable(){
    await this.checkboxDisableExcelTemplates.click();
  }

  async checkboxDisableTemplatesEnable(){ 
    await this.checkboxDisableTemplates.click();
  }

  async checkboxAutomaticHeaderDetectionEnable(){
    await this.checkboxAutomaticHeaderDetection.click();
  }

  async checkboxPromptsEnable(){
    await this.checkboxPrompts.click();
  }

  async checkboxEnableExamplesEnable(){
    await this.checkboxEnableExamples.click();
  }

  async checkboxDeveloperModeEnable(){
    await this.checkboxDeveloperMode.click();
  }

  async checkboxAllowManualInputEnable(){
    await this.checkboxAllowManualInput.click();
  }
  async checkboxAllowCustomColumnsEnable(){
    await this.checkboxAllowCustomColumns.click();
  }

  async applyAndClose() {
    await this.safeClick(this.applyButton);
    await expect(this.modal).not.toBeVisible({ timeout: 12000 });
  }

  async checkboxModalEnable(){
    await this.checkboxModal.click();
  }

  async enableMultipleFileUpload() {
    await this.checkboxMultipleFileUpload.click();
  }

  async checkboxEmbedUploadAreaEnable(){ 
    await this.checkboxEmbedUploadArea.click();
  }

  async toggle(label: string, enable: boolean) {
    const checkbox = this.modal.getByLabel(label);
    const isChecked = await checkbox.isChecked();
    if (isChecked !== enable) {
      await this.safeClick(checkbox);
    }
  }

  async setTitle(title: string) {
    await this.safeType(this.titleInput, title);
  }

  async setLicenseKey(key: string) {
    await this.safeType(this.licenseKeyInput, key);
  }

    selectByLabel(labelText: string): Locator {
    return this.modal
      .locator('.nuvo-formElement', { hasText: labelText })
      .locator('.nuvo-select__toggle');
  }
    
  async setTargetDataModel(modelName: string) {
    await this.selectOption('Target Data Model', modelName);
  }

  async setContextualEngine(modelName: string) {
    await this.selectOption('Contextual Engine', modelName);
  }
  
    async selectOption(labelText: string, optionText: string) {
      const select = this.selectByLabel(labelText);
      await expect(select).toBeVisible({ timeout: 10000 });
      await select.click();
      const option = this.page.getByRole('option', { name: optionText });
      await expect(option).toBeVisible({ timeout: 5000 });
      await option.scrollIntoViewIfNeeded();
      await option.click();
  
    }

  async selectContextualEngine(option: string) {
    await this.safeClick(this.contextualEngineSelect);
    await this.modal.getByRole('option', { name: option }).click();
  }
}