import {Page} from "@playwright/test";
import { checkoutpagelocators } from "../locators/checkoutpagelocators";

export class CheckoutPage {
    constructor(private page: Page) {}

async  getcheckoutelements(){
    return{
        pageinfo: await checkoutpagelocators(this.page).pageinfo,
        cancelbutton: await checkoutpagelocators(this.page).cancelbutton,
        continuebutton: await checkoutpagelocators(this.page).continuebutton,
        
}}

async fillcheckoutform(firstname: string, lastname: string, postalcode: string){
    await checkoutpagelocators(this.page).firstname.fill(firstname);
    await checkoutpagelocators(this.page).lastname.fill(lastname);
    await checkoutpagelocators(this.page).postalcode.fill(postalcode);
}
 async clickcontinuebutton(){
    await checkoutpagelocators(this.page).continuebutton.click();
 }
 async clickcancelbutton(){
    await checkoutpagelocators(this.page).cancelbutton.click();
}
async geterrormsg(){
    return await checkoutpagelocators(this.page).errormsg.textContent();
}
}
