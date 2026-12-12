import {Page} from '@playwright/test';
import { finalpagelocators } from '../locators/finalpagelocator';

 export class finalPage{
    constructor(private page: Page) {}

    async getfinalpageelements(){
        return{
            pageinfo: finalpagelocators(this.page).pageinfo,
            backhomebutton: finalpagelocators(this.page).backhomebutton,
            successmsg: finalpagelocators(this.page).successmsg,
        }

    }
    async successmsgtext(){
        const text =finalpagelocators(this.page).successmsg.innerText();
        return (await text).trim();
        
    }

    async clickonbackhomebutton(){
        await  finalpagelocators(this.page).backhomebutton.click();
    }

}