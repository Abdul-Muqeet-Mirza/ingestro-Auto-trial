import { test as base } from '@playwright/test';
import { ImporterMainPage } from '../pages/ImporterMainPage';
import { ConfigureModalPage } from '../pages/ConfigureModal';
import { APP_URL } from '../utils/constants';

export const test = base.extend<{
  mainPage: ImporterMainPage;
  configModal: ConfigureModalPage;
}>({
  mainPage: async ({ page }, use) => {
    const main = new ImporterMainPage(page);
    await main.goto(APP_URL);
    await use(main);
  },
  configModal: async ({ page }, use) => {
    await use(new ConfigureModalPage(page));
  },
});