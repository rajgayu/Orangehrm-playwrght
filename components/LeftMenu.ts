import { Page } from '@playwright/test';

export class LeftMenu{

constructor(private page:Page){}

async clickMenu(menuName:string){

await this.page.getByRole('link',{name:menuName}).click();

}

}