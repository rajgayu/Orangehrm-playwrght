import { expect, Page } from '@playwright/test';

export class PIMPage{

constructor(private page:Page){}

async verifyPIM(){

await expect(this.page.locator('h6')).toHaveText('PIM');

}

}