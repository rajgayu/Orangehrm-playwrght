import { test, expect } from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PIMPage } from '../pages/PIMPages';

import { LeftMenu } from '../components/LeftMenu';
import { EmployeeForm } from '../components/EmployeeForm';
import { EmployeeSearch } from '../components/EmployeeSearch';
import { EmployeeTable } from '../components/EmployeeTable';

import { employee } from '../utils/TestData';

test('Employee Workflow', async ({ page }) => {

const login = new LoginPage(page);
const dashboard = new DashboardPage(page);
const menu = new LeftMenu(page);
const pim = new PIMPage(page);
const form = new EmployeeForm(page);
const search = new EmployeeSearch(page);
const table = new EmployeeTable(page);

await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

await login.login('Admin', 'admin123');

    await dashboard.verifyDashboard();

    await menu.clickMenu('PIM');

    await pim.verifyPIM();

    await form.addEmployee(employee.firstName, employee.lastName);

    await expect(page.locator('.oxd-toast')).toContainText('Successfully Saved');

    await menu.clickMenu('PIM');

    await search.searchEmployee(employee.firstName);

    await table.deleteEmployee();

    await search.searchEmployee(employee.firstName);

   await table.verifyDeleted(employee.firstName);


});