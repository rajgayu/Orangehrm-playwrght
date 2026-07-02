import { Page, expect } from '@playwright/test';
import { PIMLocator } from '../locators/PIMLocator';

export class EmployeeForm {

    constructor(private page: Page) {}

    async clickAddEmployee() {

        await this.page.locator(PIMLocator.addButton).click();

        await expect(
            this.page.getByRole('heading', { name: 'Add Employee' })
        ).toBeVisible();
    }

        async fillEmployee(first: string, last: string){
        await this.page.locator(PIMLocator.firstName).fill(first);

        await this.page.getByPlaceholder('Last Name').fill(last);

        }

       async saveEmployee() {
    const loader = this.page.locator('.oxd-form-loader');

    // Wait for loader to disappear if it is present
    try {
        await loader.waitFor({ state: 'hidden', timeout: 10000 });
    } catch {
        // Ignore if loader never appears
    }

    await this.page.getByRole('button', { name: 'Save' }).click();
}
    
    async addEmployee(first: string, last: string) {
        await this.clickAddEmployee();
        await this.fillEmployee(first,last);
        await this.saveEmployee();

        
    }

    
}