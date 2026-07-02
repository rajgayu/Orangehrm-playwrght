import { Page } from '@playwright/test';

export class EmployeeSearch {

    constructor(private page: Page) {}

    async searchEmployee(name: string) {

        await this.page.locator('(//input[@placeholder="Type for hints..."])[1]').fill(name);

        await this.page.getByRole('button', { name: 'Search' }).click();

        // Wait for search results to refresh
        await this.page.waitForLoadState('networkidle');
    }
}