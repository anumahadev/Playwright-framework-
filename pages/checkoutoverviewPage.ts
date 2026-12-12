import {Page} from '@playwright/test';
import { checkoutoverviewlocators } from '../locators/checkoutoverviewlocators';
 export class CheckoutOverviewPage{
    constructor(private page: Page) {}

    async getcheckoutoverviewpageelements(){
        return{
            pageinfo: checkoutoverviewlocators(this.page).pageinfo,
            cancelbutton: checkoutoverviewlocators(this.page).cancelbutton,
            finishbutton: checkoutoverviewlocators(this.page).finishbutton,
        }

    }
    async getoverviewproducts(){
         const allnames=await checkoutoverviewlocators(this.page).productname.allTextContents();
                const alldesc=await checkoutoverviewlocators(this.page).productdescription.allTextContents();
                 const prices=await checkoutoverviewlocators(this.page).productprices.allTextContents();
            
                 const allcartproducts=allnames.map((_,i) =>
                ( {
                  name : allnames[i].trim(),
                  desc : alldesc[i].trim(),
                  price :prices[i].trim()
        
        
        
                 })
                )
              return allcartproducts;

            }

async getitemtotal(){
    const text=await checkoutoverviewlocators(this.page).itemtotal.textContent();
    //remove the "Item total: $" part from the string and convert it to a number
    return parseFloat( text!.replace("Item total: $","") .trim());
//!--> value wont be null
}
async gettax(){
        const text=await checkoutoverviewlocators(this.page).tax.textContent();
        //remove the "Item total: $" part from the string and convert it to a number
        return parseFloat( text!.replace("Tax: $","") .trim());
}  
async gettotal(){
    const text=await checkoutoverviewlocators(this.page).total.textContent();
    //remove the "Item total: $" part from the string and convert it to a number
    return parseFloat (text!.replace("Total: $","") .trim());
}
async clickcancelbutton(){
    await checkoutoverviewlocators(this.page).cancelbutton.click();
}
async clickfinishbutton(){
    await checkoutoverviewlocators(this.page).finishbutton.click();
}
    }

 
