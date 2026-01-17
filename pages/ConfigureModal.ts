// import { Page, Locator, expect } from '@playwright/test';

// export class ConfigureModal {
//   readonly page: Page;
//   readonly root: Locator;

//   constructor(page: Page) {
//     this.page = page;
//     this.root = page.locator('.nuvo-dialog__content[role="dialog"]');
//   }

//   /* ----------------------------- Visibility ----------------------------- */

//   async expectVisible() {
//     await expect(
//       this.root.locator('.nuvo-dialog__title', { hasText: 'Configure' })
//     ).toBeVisible({ timeout: 20000 });
//   }

//   async expectHidden() {
//     await expect(this.root).toHaveCount(0);
//   }

//   /* ---------------------------- Header Actions --------------------------- */

//   fullscreenButton(): Locator {
//     return this.root.getByTestId('fullscreen-button');
//   }

//   closeButton(): Locator {
//     return this.root.getByTestId('dismiss-button');
//   }

//   async close() {
//     await this.closeButton().click();
//   }

//   /* -------------------------------- Tabs -------------------------------- */

//   tab(name: string): Locator {
//     return this.root
//       .locator('.nuvo-tabs__tab-item')
//       .filter({ hasText: name })
//       .first();
//   }

//   async switchToTab(name: string) {
//     await this.tab(name).click();
//   }

//   /* ------------------------- Generic Form Helpers ------------------------ */

//   inputByName(name: string): Locator {
//     return this.root.locator(`input[name="${name}"]`);
//   }

//   async fillInput(name: string, value: string | number) {
//     const input = this.inputByName(name);
//     await expect(input).toBeVisible({ timeout: 10000 });
//     await input.fill(String(value));
//   }

//   /* -------------------------- Checkboxes (STABLE) ------------------------ */

//   private checkboxContainer(label: string): Locator {
//     return this.root
//       .locator('.nuvo-checkbox')
//       .filter({ hasText: label })
//       .first();
//   }

//   private checkboxInput(label: string): Locator {
//     return this.checkboxContainer(label).locator('input[type="checkbox"]');
//   }

//   async setCheckboxByLabel(label: string, value: boolean) {
//     const container = this.checkboxContainer(label);
//     const input = this.checkboxInput(label);

//     await container.scrollIntoViewIfNeeded();
//     await expect(container).toBeVisible({ timeout: 10000 });

//     const checked = await input.isChecked();
//     if (checked !== value) {
//       await container.click();
//     }
//   }

//   /* ----------------------------- Selects -------------------------------- */

//   selectByLabel(labelText: string): Locator {
//     return this.root
//       .locator('.nuvo-formElement', { hasText: labelText })
//       .locator('.nuvo-select__toggle');
//   }

//   async selectOption(labelText: string, optionText: string) {
//     const select = this.selectByLabel(labelText);
//     await expect(select).toBeVisible({ timeout: 10000 });
//     await select.click();

//     await this.page
//       .locator('.nuvo-select__option, .nuvo-option')
//       .filter({ hasText: optionText })
//       .first()
//       .click();
//   }

//   /* ------------------------- Multi-Select / Tags ------------------------- */

//   async addMultiSelectOption(labelText: string, optionText: string) {
//     await this.selectOption(labelText, optionText);
//   }

//   async removeTag(tagText: string) {
//     await this.root
//       .locator('.nuvo-tag', { hasText: tagText })
//       .locator('.nuvo-tag__remove')
//       .click();
//   }

//   /* ------------------------- Configuration Actions ----------------------- */

//   async clearPreviousMapping() {
//     await this.root
//       .locator('button', { hasText: 'Clear Previous Mapping' })
//       .click();
//   }

//   /* --------------------------- Preferences ------------------------------ */

//   async setTitle(title: string) {
//     await this.fillInput('title', title);
//   }

//   async setLanguage(language: string) {
//     await this.selectOption('Language', language);
//   }

//   async setCompleteImportAction(value: string) {
//     await this.selectOption('Complete Import Action', value);
//   }

//   async setButtonMode(value: string) {
//     await this.selectOption('Button Mode', value);
//   }

//   async setContextualEngine(value: string) {
//     await this.selectOption('Contextual Engine', value);
//   }

//   async setMappingViewMode(value: string) {
//     await this.selectOption('Mapping View Mode', value);
//   }

//   /* ---------------- Column Mapping Configuration ------------------------ */

//   async setProcessingEngine(engine: string) {
//     await this.selectOption('Processing Engine', engine);
//   }

//   async setMappingThreshold(value: number) {
//     await this.fillInput('columnMappingConfiguration.threshold', value);
//   }

//   /* ------------------------- Submit / Success ---------------------------- */

//   async setSubmitModalOption(label: string, value: boolean) {
//     await this.setCheckboxByLabel(label, value);
//   }

//   async setSuccessModalOption(label: string, value: boolean) {
//     await this.setCheckboxByLabel(label, value);
//   }

//   /* --------------------------- Additional Info --------------------------- */

//   async setAdditionalInfoStep(label: string, value: boolean) {
//     await this.setCheckboxByLabel(label, value);
//   }

//   /* ----------------------------- Self Host ------------------------------- */

//   async setBaseUrl(url: string) {
//     await this.fillInput('baseUrl', url);
//   }

//   /* ------------------------------ Others -------------------------------- */

//   async setLicenseKey(key: string) {
//     await this.fillInput('licenseKey', key);
//   }

//   async setDeveloperMode(enabled: boolean) {
//     await this.setCheckboxByLabel('Developer Mode', enabled);
//   }

//   async setTargetDataModel(modelName: string) {
//     await this.selectOption('Target Data Model', modelName);
//   }

//   async editTargetDataModel() {
//     await this.root.locator('button', { hasText: 'Edit' }).click();
//   }

//   async createNewTargetDataModel() {
//     await this.root.locator('button', { hasText: 'Create New' }).click();
//   }

//   async setMaxEntries(value: number) {
//     await this.fillInput('maxEntries', value);
//   }

//   async setMassiveErrorAlertThreshold(value: number) {
//     await this.fillInput('enableMassiveErrorAlert', value);
//   }

//   /* --------------------------- Footer Actions ---------------------------- */

//   async reset() {
//     await this.root.locator('button', { hasText: 'Reset' }).click();
//   }

//   async cancel() {
//     await this.root.locator('button', { hasText: 'Cancel' }).click();
//   }

//   async apply() {
//     const applyButton = this.root.locator('button', { hasText: 'Apply' });
//     await expect(applyButton).toBeEnabled({ timeout: 10000 });
//     await applyButton.click();
//   }
// }

// pages/configure-modal.page.ts

import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './basePage';  

export class ConfigureModalPage extends BasePage {
  // Main modal container & controls
  readonly modal: Locator;
  readonly title: Locator;
  readonly closeButton: Locator;
  readonly fullscreenButton: Locator;
  readonly applyButton: Locator;
  readonly cancelButton: Locator;
  readonly resetButton: Locator;

  // Tabs
  readonly tabConfiguration: Locator;
  readonly tabCleaningFunction: Locator;
  readonly tabPreloadData: Locator;
  readonly tabStepHandler: Locator;
  readonly tabStyle: Locator;
  readonly tabI18nOverride: Locator;

  // Configuration checkboxes (most common ones)
  readonly checkboxModal: Locator;
  readonly checkboxDisableExcelTemplates: Locator;
  readonly checkboxEmbedUploadArea: Locator;
  readonly checkboxAllowCustomColumns: Locator;
  readonly checkboxAutomaticHeaderDetection: Locator;
  readonly checkboxPrompts: Locator;
  readonly checkboxAllowCustomOptions: Locator;
  readonly checkboxDisableTemplates: Locator;
  readonly checkboxAllowTransposing: Locator;
  readonly checkboxShowProbability: Locator;
  readonly checkboxOnlyMappedColumns: Locator;
  readonly checkboxEnableExamples: Locator;
  readonly checkboxAllowManualInput: Locator;
  readonly checkboxSmartTable: Locator;
  readonly checkboxMultipleFileUpload: Locator;
  readonly checkboxAutomaticMapping: Locator;
  readonly checkboxCleaningAssistant: Locator;

  // Quick access to frequently used sections
  readonly titleInput: Locator;
  readonly languageSelect: Locator;
  readonly inputTypesSelect: Locator;
  readonly completeImportActionSelect: Locator;

  // Column Mapping section
  readonly processingEngineSelect: Locator;
  readonly thresholdInput: Locator;
  // Buttons / actions
readonly clearPreviousMappingButton: Locator;
readonly targetDataModelEditButton: Locator;
readonly targetDataModelCreateButton: Locator;

// Preferences selects
readonly buttonModeSelect: Locator;
readonly contextualEngineSelect: Locator;
readonly mappingViewModeSelect: Locator;

// Column Mapping
readonly layersSelect: Locator;

// Submit Modal Configuration
readonly checkboxSubmitExportButton: Locator;
readonly checkboxSubmitImportSummary: Locator;
readonly checkboxSubmitDisplay: Locator;

// Success Modal Configuration
readonly checkboxSuccessDisplay: Locator;
readonly checkboxSuccessImportSummary: Locator;

// Additional Info
readonly checkboxUploadStep: Locator;
readonly checkboxSheetSelectionStep: Locator;
readonly checkboxHeaderStep: Locator;
readonly checkboxJoinSheetsStep: Locator;
readonly checkboxMappingStep: Locator;
readonly checkboxReviewStep: Locator;

// Self Host
readonly baseUrlInput: Locator;

// Others
readonly licenseKeyInput: Locator;
readonly checkboxDeveloperMode: Locator;
readonly targetDataModelSelect: Locator;
readonly maxEntriesInput: Locator;
readonly massiveErrorAlertInput: Locator;


  constructor(page: Page) {
    super(page);

    // Modal root
    this.modal = page.locator('.nuvo-dialog__content[role="dialog"]');
    this.title = this.modal.locator('.nuvo-dialog__title').getByText('Configure');
    this.closeButton = this.modal.locator('button[data-testid="dismiss-button"]');
    this.fullscreenButton = this.modal.locator('button[data-testid="fullscreen-button"]');
    this.applyButton = this.modal.locator('.nuvo-dialog__footer button:has-text("Apply")');
    this.cancelButton = this.modal.locator('.nuvo-dialog__footer button:has-text("Cancel")');
    this.resetButton = this.modal.locator('.configure-form__resetButton:has-text("Reset")');

    // Tabs
    this.tabConfiguration = this.modal.locator('.nuvo-tabs__tab-item:has-text("Configuration")');
    this.tabCleaningFunction = this.modal.locator('.nuvo-tabs__tab-item:has-text("Cleaning Function")');
    this.tabPreloadData = this.modal.locator('.nuvo-tabs__tab-item:has-text("Preload Data")');
    this.tabStepHandler = this.modal.locator('.nuvo-tabs__tab-item:has-text("Step Handler")');
    this.tabStyle = this.modal.locator('.nuvo-tabs__tab-item:has-text("Style")');
    this.tabI18nOverride = this.modal.locator('.nuvo-tabs__tab-item:has-text("i18n Override")');

    // Most used checkboxes
    this.checkboxModal = this.modal.locator('label:has-text("Modal") input[type="checkbox"]');
    this.checkboxDisableExcelTemplates = this.modal.locator('label:has-text("Disable Excel Templates") input');
    this.checkboxEmbedUploadArea = this.modal.locator('label:has-text("Embed Upload Area") input');
    this.checkboxAllowCustomColumns = this.modal.locator('label:has-text("Allow Custom Columns") input');
    this.checkboxAutomaticHeaderDetection = this.modal.locator('label:has-text("Automatic Header Detection") input');
    this.checkboxEnableExamples = this.modal.locator('label:has-text("Enable Examples") input');
    this.checkboxAllowManualInput = this.modal.locator('label:has-text("Allow Manual Input") input');
    this.checkboxSmartTable = this.modal.locator('label:has-text("Smart Table") input');
    this.checkboxMultipleFileUpload = this.modal.locator('label:has-text("Multiple File Upload") input');
    this.checkboxAutomaticMapping = this.modal.locator('label:has-text("Automatic Mapping") input');
    this.checkboxCleaningAssistant = this.modal.locator('label:has-text("Cleaning Assistant") input');
    this.checkboxPrompts = this.modal.locator('label:has-text("Prompts") input[type="checkbox"]');
    this.checkboxAllowCustomOptions = this.modal.locator('label:has-text("Allow Custom Options") input[type="checkbox"]');
    this.checkboxDisableTemplates = this.modal.locator('label:has-text("Disable Templates") input[type="checkbox"]');
    this.checkboxAllowTransposing = this.modal.locator('label:has-text("Allow Transposing") input[type="checkbox"]');
    this.checkboxShowProbability = this.modal.locator('label:has-text("Show Probability") input[type="checkbox"]');
    this.checkboxOnlyMappedColumns = this.modal.locator('label:has-text("Only Mapped Columns") input[type="checkbox"]');    

        // Buttons / actions
    this.clearPreviousMappingButton = this.modal.locator('button:has-text("Clear Previous Mapping")');
    this.targetDataModelEditButton = this.modal.locator('button:has-text("Edit")');
    this.targetDataModelCreateButton = this.modal.locator('button:has-text("Create New")');

    // Preferences
    this.buttonModeSelect = this.modal.locator('.nuvo-formElement:has-text("Button Mode") .nuvo-select');
    this.contextualEngineSelect = this.modal.locator('.nuvo-formElement:has-text("Contextual Engine") .nuvo-select');
    this.mappingViewModeSelect = this.modal.locator('.nuvo-formElement:has-text("Mapping View Mode") .nuvo-select');

    // Column Mapping
    this.layersSelect = this.modal.locator('.nuvo-formElement:has-text("Layers") .nuvo-select');

    // Submit Modal Configuration
    this.checkboxSubmitExportButton = this.modal.locator('input[name="submitModalConfiguration.exportButton"]');
    this.checkboxSubmitImportSummary = this.modal.locator('input[name="submitModalConfiguration.importSummary"]');
    this.checkboxSubmitDisplay = this.modal.locator('input[name="submitModalConfiguration.display"]');

    // Success Modal Configuration
    this.checkboxSuccessDisplay = this.modal.locator('input[name="successModalConfiguration.display"]');
    this.checkboxSuccessImportSummary = this.modal.locator('input[name="successModalConfiguration.importSummary"]');
    // Additional Info
    this.checkboxUploadStep = this.modal.locator('input[name="additionalInfo.uploadStep"]');
    this.checkboxSheetSelectionStep = this.modal.locator('input[name="additionalInfo.sheetSelectionStep"]');
    this.checkboxHeaderStep = this.modal.locator('input[name="additionalInfo.headerStep"]');
    this.checkboxJoinSheetsStep = this.modal.locator('input[name="additionalInfo.joinSheetsStep"]');
    this.checkboxMappingStep = this.modal.locator('input[name="additionalInfo.mappingStep"]');
    this.checkboxReviewStep = this.modal.locator('input[name="additionalInfo.reviewStep"]');
    // Self Host
    this.baseUrlInput = this.modal.locator('input[name="baseUrl"]');
    // Others
    this.licenseKeyInput = this.modal.locator('input[name="licenseKey"]');
    this.checkboxDeveloperMode = this.modal.locator('input[name="developerMode"]');
    this.targetDataModelSelect = this.modal.locator('.nuvo-formElement:has-text("Target Data Model") .nuvo-select');
    this.maxEntriesInput = this.modal.locator('input[name="maxEntries"]');
    this.massiveErrorAlertInput = this.modal.locator('input[name="enableMassiveErrorAlert"]');

    // Important inputs/selects
    this.titleInput = this.modal.locator('input[name="title"]');
    this.languageSelect = this.modal.locator('.nuvo-select:has(> .nuvo-select__toggle-value:text("English"))');
    this.inputTypesSelect = this.modal.locator('.nuvo-select:has-text("JSON")'); // has multiple tags
    this.completeImportActionSelect = this.modal.locator('.nuvo-select:has-text("Discard")');
    this.processingEngineSelect = this.modal.locator('.nuvo-select:has-text("Node")');
    this.thresholdInput = this.modal.locator('input[name="columnMappingConfiguration.threshold"]');
  }

  // ────────────────────────────────────────────────────────────────────────────────
  //                              Basic Modal Actions
  // ────────────────────────────────────────────────────────────────────────────────

  async waitForModalToBeVisible(timeoutMs = 12000) {
    await expect(this.modal).toBeVisible({ timeout: timeoutMs });
    await expect(this.title).toBeVisible();
  }

  async closeModal() {
    await this.safeClick(this.closeButton);
    await expect(this.modal).not.toBeVisible({ timeout: 8000 });
  }

  async clickApply() {
    await this.safeClick(this.applyButton);
    // You may want to wait for modal close or success toast depending on behavior
    await this.page.waitForTimeout(800); // small grace period
  }

  async clickCancel() {
    await this.safeClick(this.cancelButton);
  }

  async clickReset() {
    await this.safeClick(this.resetButton);
  }

  // ────────────────────────────────────────────────────────────────────────────────
  //                             Tab Navigation
  // ────────────────────────────────────────────────────────────────────────────────

  async goToConfigurationTab() {
    await this.safeClick(this.tabConfiguration);
    await expect(this.tabConfiguration).toHaveClass(/--active/);
  }

  async goToCleaningFunctionTab() {
    await this.safeClick(this.tabCleaningFunction);
  }

  // ... you can add other tabs similarly

  // ────────────────────────────────────────────────────────────────────────────────
  //                             Checkbox Helpers
  // ────────────────────────────────────────────────────────────────────────────────

  async toggleCheckbox(checkbox: Locator, enable: boolean) {
    const isChecked = await checkbox.isChecked();
    if (isChecked !== enable) {
      await this.safeClick(checkbox);
    }
  }

  async enableModalMode() {
    await this.toggleCheckbox(this.checkboxModal, true);
  }

  async enableMultipleFileUpload() {
    await this.toggleCheckbox(this.checkboxMultipleFileUpload, true);
  }

  async enableAutomaticMapping() {
    await this.toggleCheckbox(this.checkboxAutomaticMapping, true);
  }

  async enableCleaningAssistant() {
    await this.toggleCheckbox(this.checkboxCleaningAssistant, true);
  }

  // ────────────────────────────────────────────────────────────────────────────────
  //                             Common Form Actions
  // ────────────────────────────────────────────────────────────────────────────────

  async setTitle(newTitle: string) {
    await this.safeType(this.titleInput, newTitle);
  }

  async setThreshold(value: number | string) {
    await this.safeType(this.thresholdInput, value.toString());
  }

    async setLicenseKey(LICENSE_KEY: string) {
    await this.licenseKeyInput.fill(LICENSE_KEY);
  }

  // Example: quick preset for common testing config
  async applyCommonTestingPreset() {
    await this.enableModalMode();
    await this.enableMultipleFileUpload();
    await this.enableAutomaticMapping();
    await this.setTitle('Automated Test Import');
    await this.setThreshold(0.75);
    await this.clickApply();
  }
}