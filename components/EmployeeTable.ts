import { Page, expect } from '@playwright/test';

export class EmployeeTable {

    constructor(private page: Page) {}

    async verifyDeleted(employeeName: string) {
        const row = this.page.locator(`.oxd-table-row:has-text("${employeeName}")`);
        await expect(row).toHaveCount(0);
    }

    async deleteEmployee() {

        await this.page.locator('.oxd-table-card .oxd-checkbox-wrapper').first().click();

        await this.page.getByRole('button', { name: 'Delete Selected' }).click();

        await this.page.getByRole('button', { name: 'Yes, Delete' }).click();

        await expect(this.page.locator('.oxd-toast')).toContainText('Successfully Deleted');
    }

      

}