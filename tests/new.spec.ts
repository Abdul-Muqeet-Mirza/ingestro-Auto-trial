// import { expect, test } from '@playwright/test';
// import { ConfigureModal } from '../pages/ConfigureModal';

// test('Update Title', async ({ page }) => {
//   const configModal = new ConfigureModal(page);

//   await page.goto('https://nuvo-staging:q7%21XiQz%26dRt9h%21hR@demo-staging.ingestro.com/');
// await page.waitForTimeout(9000);
//   // 1. Click the button that opens the modal
//   await page.getByRole('button', { name: 'Configure' }).click();
//   await page.waitForTimeout(2000);

//   // 2. Verify visibility (the POM now handles the portal automatically)
//   await configModal.expectVisible();

//   // 3. Perform actions
//   await configModal.setTitle('Automation Title');
//   //await configModal.setCheckbox('automaticHeaderDetection', true);
  
//   // 4. Save changes
//   await configModal.apply();
//     await page.waitForTimeout(5000);
//   //await expect(page.getByRole('heading', { name: 'Automation Title' })).toBeVisible();
//   await configModal.expectHidden();

//   // 5. Verify the "Double Replication" logic
//   const headings = page.getByRole('heading', { name: 'Automation Title' });
  
//   // This replaces .toBeVisible() and handles the strict mode issue
//   await expect(headings).toHaveCount(2);

//   // Optional: Verify both are actually visible to the user
//   await expect(headings.first()).toBeVisible();
//   await expect(headings.nth(1)).toBeVisible();

// });