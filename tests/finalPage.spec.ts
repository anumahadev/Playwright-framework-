import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';
import { baseurl, username, password } from '../utils/envConfig';
import { LoginPage } from '../pages/loginPage';
import { loginlocators } from '../locators/loginlocators';
import { productpagelocators } from '../locators/productpagelocators';
import { CartPage } from '../pages/cartPage';
import { productsToCart } from '../testdata/products';
import { finalPage } from '../pages/finalPage';
import { CheckoutPage } from '../pages/checkoutPage';
import { checkoutpagelocators } from '../locators/checkoutpagelocators';
import {checkoutdata} from '../testdata/checkoutdata';
import { CheckoutOverviewPage } from '../pages/checkoutoverviewPage';
test.describe("final page validation", () => {

    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage:CartPage;
    let checkoutPage:CheckoutPage;
    let checkoutOverviewPage:CheckoutOverviewPage;
    let finalepage:finalPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        
        //create checkout page object
        checkoutPage = new CheckoutPage(page);

        //create checkout overview page object
        checkoutOverviewPage = new CheckoutOverviewPage(page);
        finalepage = new finalPage(page);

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
        await checkoutOverviewPage.clickfinishbutton();



      

    })

    test("Validate final page URL and UI elements",async({page})=>{
        await expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");
        const elements = await finalepage.getfinalpageelements();
        await expect (elements.backhomebutton).toBeVisible();
        await expect (elements.pageinfo).toBeVisible();
        await expect (elements.successmsg).toBeVisible();


    })
   
    test("Validate the suscess message ",async({page})=>{
     const msg=await finalepage.successmsgtext();
     expect (msg).toBe("Thank you for your order!");

     
    })

    test("Validate back home button", async ({ page }) => {
       
    await finalepage.clickonbackhomebutton;
    expect(page).toHaveURL("https://www.saucedemo.com/checkout-complete.html");



    })

   })