import { Page } from "@playwright/test";
import { cartpagelocators } from "../locators/cartpagelocators";
 export class CartPage {
    constructor(private page: Page) {

    }
    async clickoncontinueshopping(){
        await cartpagelocators(this.page).continueshoppingbutton.click();
    }

    async getcartpageelements(){
        return{
            carttitle: cartpagelocators(this.page).carttitle,
            shoppingcart:cartpagelocators(this.page).continueshoppingbutton,
            checkout:cartpagelocators(this.page).checkoutbutton

        }
    }

    async getcartproducts(){
        const allnames=await cartpagelocators(this.page).productname.allTextContents();
        const alldesc=await cartpagelocators(this.page).productdescription.allTextContents();
         const prices=await cartpagelocators(this.page).productprices.allTextContents();
    
         const allcartproducts=allnames.map((_,i) =>
        ( {
          name : allnames[i].trim(),
          desc : alldesc[i].trim(),
          price :prices[i].trim()



         })
        )
      return allcartproducts;
    }
    async removefirstproduct(){
        await cartpagelocators(this.page).removebutton.first().click();
    }

    async clickcheckoutbutton(){
                await cartpagelocators(this.page).checkoutbutton.click();

    }
 }