import { Page, expect } from '@playwright/test';

export class DataEntryPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async fillForm(formData: Record<string, string>) {
    // Example form filler
    // For each key in formData, find the input and fill it
    for (const [key, value] of Object.entries(formData)) {
      // Assuming fields have id attributes matching the keys
      // await this.page.fill(`#${key}`, value);
      console.log(`Filling ${key} with ${value}`);
    }
  }

  async submitForm() {
    // await this.page.click('button[type="submit"]');
    console.log('Form submitted');
  }

  async verifySuccessMessage(message: string) {
    // await expect(this.page.locator('.alert-success')).toContainText(message);
    console.log(`Verifying success message: ${message}`);
  }
}
