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
import { CheckoutOverviewPage } from '../pages/checkoutoverviewPage';
test.describe("checkout overview page validation", () => {

    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage:CartPage;
    let checkoutPage:CheckoutPage;
    let checkoutOverviewPage:CheckoutOverviewPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        
        //create checkout page object
        checkoutPage = new CheckoutPage(page);

        //create checkout overview page object
        checkoutOverviewPage = new CheckoutOverviewPage(page);

        await page.goto(baseurl);
        await loginPage.login(username, password);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
        //add product to cart
        await productPage.addspecificproducttocart(productsToCart);
        await productPage.clickoncartlink();
        //click checkout button
        await cartPage.clickcheckoutbutton();
        //fill checkout form
        await checkoutPage.fillcheckoutform(checkoutdata.firstname,checkoutdata.lastname,checkoutdata.postalcode);
        await checkoutPage.clickcontinuebutton();



      

    })

    test("Validate checkout overview page URL and UI elements",async({page})=>{
      await expect(page).toHaveURL("https://www.saucedemo.com/checkout-step-two.html");
      const elements = await checkoutPage.getcheckoutelements();
      await expect(elements.pageinfo).toBeVisible();
      await expect (elements.cancelbutton).toBeVisible();
      await expect(elements.cancelbutton).toBeVisible();
    })
   
    test("Validate cancel button functionality",async({page})=>{
        await checkoutOverviewPage.clickcancelbutton();
        await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    })

    test("Validate item total calculation", async ({ page }) => {
        const overviewproducts = await checkoutOverviewPage.getoverviewproducts();
        const calculatestotal =overviewproducts.reduce((sum,{price})=>sum+parseFloat(price.replace("$","")),0)

       const UIitemtotal = await checkoutOverviewPage.getitemtotal();
       expect(calculatestotal).toBe(UIitemtotal)




    })
    test("Validate final total(Itemtotal+tax)",async ({page}) => {
        const Itemtotal=await checkoutOverviewPage.getitemtotal();
        const tax=await checkoutOverviewPage.gettax();
        const finaltotal=await checkoutOverviewPage.gettotal();

        const expectedfinaltotal=Itemtotal+tax;
        expect (finaltotal).toBe(expectedfinaltotal);
    })

    
})