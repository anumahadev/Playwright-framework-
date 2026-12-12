import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';
import { baseurl, username, password } from '../utils/envConfig';
import { LoginPage } from '../pages/loginPage';
import { loginlocators } from '../locators/loginlocators';
import { productpagelocators } from '../locators/productpagelocators';
import { CartPage } from '../pages/cartPage';
import { productsToCart } from '../testdata/products';
import { CheckoutPage } from '../pages/checkoutPage';
import { checkoutpagelocators } from '../locators/checkoutpagelocators';
import {checkoutdata} from '../testdata/checkoutdata';

test.describe("cart page validation", () => {

    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage:CartPage;
    let checkoutPage:CheckoutPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        //create checkout page object
        checkoutPage = new CheckoutPage(page);
        await page.goto(baseurl);
        await loginPage.login(username, password);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        //add product to cart
        await productPage.addFirstProductToCart();
        await productPage.clickoncartlink();

      

    })
    test("Validate checkout page URL and UI elements",async({page})=>{
     await cartPage.clickcheckoutbutton();
     await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-one.html");

     const elements= await checkoutPage.getcheckoutelements();
     await expect(elements.pageinfo).toBeVisible();
     await expect(elements.cancelbutton).toBeVisible();
     await expect(elements.continuebutton).toBeVisible();

    })
  
    test("Validate cancel button functionality ",async({page})=>
        {
            await cartPage.clickcheckoutbutton();
            await checkoutPage.clickcancelbutton();
            await expect(page).toHaveURL("https://www.saucedemo.com/cart.html");
            

    })

    test("Validate continue button functionality ",async({page})=>{
        
        await cartPage.clickcheckoutbutton();
        await checkoutPage.fillcheckoutform(checkoutdata.firstname,checkoutdata.lastname,checkoutdata.postalcode);
        await checkoutPage.clickcontinuebutton();
    })

    test.only("Validate error message for empty fields",async({page})=>{
        await cartPage.clickcheckoutbutton();
        await checkoutPage.clickcontinuebutton();
        const errormsg= await checkoutPage.geterrormsg();
        expect (errormsg).toBe("Error: First Name is required");

    })
})
