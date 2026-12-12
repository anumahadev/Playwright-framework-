
import { Page } from "@playwright/test";
import { productpagelocators } from "../locators/productpagelocators";

export class ProductPage {
    constructor(private page: Page) {}

    // Logout method
    async logout() {
        await productpagelocators(this.page).settingicon.click();
        await productpagelocators(this.page).logoutlink.click();
    }

    // About page method
    async openaboutpage() {
        await productpagelocators(this.page).settingicon.click();
        await productpagelocators(this.page).aboutlink.click();
    }
    async validateproductdetails() {
    const productNames = await productpagelocators(this.page).productname.allTextContents();
    const productDescriptions = await productpagelocators(this.page).productdescription.allTextContents();
    const productPrices = await productpagelocators(this.page).productprices.allTextContents();
    const addToCartButtons = await productpagelocators(this.page).addtocartbutton.count();
    if(productNames.length === 0) {
        throw new Error("No products found");
    }
    if(productNames.length !== productDescriptions.length || productNames.length !== productPrices.length || productNames.length !== addToCartButtons){
        throw new Error("Product details are inconsistent");
    } 
}
async addFirstProductToCart() {
    await productpagelocators(this.page).addtocartbutton.first().click();
}
async addAllProductsToCart() {
  const buttons= productpagelocators(this.page).addtocartbutton;
  const count=await buttons.count();
  
    while (await buttons.count() > 0) {
        await buttons.first().click();
        await this.page.waitForTimeout(1000);
  }

}
async addspecificproducttocart(productName: string[]) {
    const addProducts = productpagelocators(this.page).productname;
    const count = await addProducts.count();

     for (let i = 0; i < count; i++) {
        const name = await productpagelocators(this.page).productname.nth(i).textContent();

        if (name && productName.includes(name.trim())) {
            const button =productpagelocators(this.page).productcard.nth(i)
                .getByRole('button', { name: 'Add to cart' });

            await button.click();
            
        }
    }
}
async filterbynameAtoZ(){
    //selecting dropdown options 
await productpagelocators(this.page).filterdropdown.selectOption("az");}
async filterbynameZtoA(){
    await productpagelocators(this.page).filterdropdown.selectOption("za");
}
async filtetbypricelowtohigh(){
    await productpagelocators(this.page).filterdropdown.selectOption("lohi");
}
async filtetbypricehightolow(){
await productpagelocators(this.page).filterdropdown.selectOption("hilo");}

async getproductnames(){
    return await productpagelocators(this.page).productname.allTextContents();
}
async getproductprices(){
    const prices=await productpagelocators(this.page).productprices.allTextContents();
    //to remove the $ s,.map() is an array method that iterates through each element of an array and 
    // returns a new array after applying a function to each element.
    //parseFloat()Converts the string into a decimal number.
    return prices.map(price=>parseFloat(price.replace('$','')))
}

async clickoncartlink(){
    await productpagelocators(this.page).cartlink.click();
}
 async getFirstProductDetails(){
   const name=await productpagelocators(this.page).productname.first().textContent();
   const desc=await productpagelocators(this.page).productdescription.first().textContent();
   const price=await productpagelocators(this.page).productprices.first().textContent();

   return{name:name?.trim(),
desc:desc?.trim(),
price:price?.trim()
   }

 }
 async getAllProductDetails(){
const allnames=await productpagelocators(this.page).productname.allTextContents();
   const alldesc=await productpagelocators(this.page).productdescription.allTextContents();
   const allprices=await productpagelocators(this.page).productprices.allTextContents();

  const allProducts = allnames.map((_, i) =>
    //- _ – current array element (underscore means you don't intend to use it).
    //- i – current element's index.
    ({
        name:allnames[i].trim(),
        desc:alldesc[i].trim(),
        price:allprices[i].trim()

    })
)
return allProducts;
 }

async getSpecificProductDetails(productNames: string[]) {

    const names = await productpagelocators(this.page).productname.allTextContents();
    const descriptions = await productpagelocators(this.page).productdescription.allTextContents();
    const prices = await productpagelocators(this.page).productprices.allTextContents();

    const allProducts = names.map((name, i) => ({
        name: name.trim(),
        desc: descriptions[i].trim(),
        price: prices[i].trim()
    }));

    return allProducts.filter(product =>
        productNames.includes(product.name)
    );
}
}
