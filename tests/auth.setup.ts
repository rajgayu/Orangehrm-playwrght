import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('Login', async ({ page }) => {

    const login = new LoginPage(page);

    await page.goto('/');

    await login.login('Admin','admin123');

    await page.context().storageState({
        path:'auth/auth.json'
    });

});