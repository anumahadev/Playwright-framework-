import { test, expect } from '@playwright/test';
import { ProductPage } from '../pages/productPage';
import { baseurl, username, password } from '../utils/envConfig';
import { LoginPage } from '../pages/loginPage';
import { loginlocators } from '../locators/loginlocators';
import { productpagelocators } from '../locators/productpagelocators';
import { CartPage } from '../pages/cartPage';
import { productsToCart } from '../testdata/products';


test.describe("cart page validation", () => {

    let loginPage: LoginPage;
    let productPage: ProductPage;
    let cartPage:CartPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        productPage = new ProductPage(page);
        cartPage = new CartPage(page);
        await page.goto(baseurl);
        await loginPage.login(username, password);
        await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');

    })
    test("Validate cart page URL and UI elements" , async({page})=>
    {
//first add product to cart
await productPage.addFirstProductToCart();
await productPage.clickoncartlink();
await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")
  const ui =cartPage.getcartpageelements()
   expect((await ui).carttitle).toBeVisible();
   expect ((await ui ).shoppingcart).toBeVisible();
   expect ((await ui).checkout).toBeVisible();
    }

    )
      test("Validate continue shopping functionality" , async({page})=>
    {await productPage.addFirstProductToCart();
     await productPage.clickoncartlink();
     await cartPage.clickoncontinueshopping();
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
        
    }
    )
      test("Validate first product in cart page" , async({page})=>
    {
      //get first product detials 
      const firstproduct= await productPage.getFirstProductDetails();  
      await productPage.addFirstProductToCart();
      await productPage.clickoncartlink();

      // this is cartproductdetails
      const cartproducts = await cartPage.getcartproducts();
      expect(cartproducts[0]).toEqual(firstproduct);

    }
    )
      test("Validate all products added to the cart page" , async({page})=>
    {
        const allproductdetails= await productPage.getAllProductDetails();
        await productPage.addAllProductsToCart();
        await productPage.clickoncartlink();
        const cardproducts = await cartPage.getcartproducts();
        expect(cardproducts).toEqual(allproductdetails);
    }
    )
      test("Validate specific products added to the cart page" , async({page})=>
    {
        //get details of the specific product details
        const getspecificProductDetails=await productPage.getSpecificProductDetails(productsToCart);
        //productstocart we are fetching from test data
        await productPage.addspecificproducttocart(productsToCart);
         await productPage.clickoncartlink();
        const cardproducts = await cartPage.getcartproducts();
        expect(cardproducts).toEqual(getspecificProductDetails);
    
        
    }
    )
      test("Validate remove product functionality" , async({page})=>
    {
        await productPage.addAllProductsToCart();
        await productPage.clickoncartlink();
        //count of the prducts, add all products and remove only first product
        const initialproducts = await cartPage.getcartproducts();
        expect (initialproducts.length).toBeGreaterThan(0)
        await cartPage.removefirstproduct();
        //assertion by reducing count by 1
        const updatedcartbutton= await cartPage.getcartproducts();
        expect (updatedcartbutton.length).toBe(initialproducts.length-1);
    }
    )
})
