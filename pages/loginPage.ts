import {loginlocators} from '../locators/loginlocators';
import {Page} from '@playwright/test';

 export class LoginPage{
    constructor (private page:Page){

    }
    async login(username:string,password:string){
        await this.page.fill(loginlocators.userNameInput,username);
        await this.page.fill(loginlocators.passwordInput,password);
        await this.page.click(loginlocators.loginButton);
    }
 }
